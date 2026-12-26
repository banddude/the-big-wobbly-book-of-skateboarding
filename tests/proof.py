"""Check the reader offline, optionally exporting a square, linked reading copy."""
from pathlib import Path
from hashlib import sha256
import os
import sys
import subprocess
import re
from collections import Counter
import unicodedata
import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = (ROOT / 'index.html').as_uri()
# These are the two original diagram assets from wobbly-art-update-20260712.
CHARTS = {
    'anatomy': ('chart-board.png', 900, 622, 'b8578b95e8674a606ce167d45662e8ce8aebffd4d050202f9b3f640fbccb5b85'),
    'truck': ('chart-truck.png', 881, 900, '8cc195d67ce4fed11fbf030b3793994363cd07bfc1727f52c46586ada14e5783'),
}
VIEWPORTS = [(320, 640), (360, 800), (375, 812), (390, 844), (430, 932),
             (560, 800), (561, 800), (568, 320), (1023, 768),
             (667, 375), (768, 1024), (844, 390), (1024, 768), (1180, 820),
             (1280, 800), (1440, 900)]
MEASURE = r"""() => {
  const failures = [];
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width + 1) failures.push('horizontal scroll');
  const paper = getComputedStyle(document.querySelector('.pg')).backgroundColor;
  for (const line of document.querySelectorAll('.stanza span')) {
    if (line.offsetHeight > parseFloat(getComputedStyle(line).lineHeight) + 1)
      failures.push('wrapped verse line: ' + line.innerText);
  }
  for (const title of document.querySelectorAll('h2')) {
    if (/^\d+\. /.test(title.innerText)) failures.push('oversize step: ' + title.innerText);
  }
  for (const el of document.querySelectorAll('.leaf')) {
    const pg = el.firstElementChild;
    if (getComputedStyle(pg).backgroundColor !== paper) failures.push(el.id + ' paper color');
    const box = pg.getBoundingClientRect();
    const foot = pg.querySelector('footer')?.getBoundingClientRect();
    const copy = pg.firstElementChild.getBoundingClientRect();
    if (pg.scrollWidth > pg.clientWidth + 1 || pg.scrollHeight > pg.clientHeight + 1)
      failures.push(el.id + ' overflow');
    if (foot && copy.bottom > foot.top + 1) failures.push(el.id + ' footer');
    if (matchMedia('print').matches && Math.abs(box.width - box.height) > 1.5)
      failures.push(el.id + ' page break');
    const art = pg.querySelector('img');
    if (!art) continue;
    if (!art.naturalWidth || !art.alt) failures.push(el.id + ' missing art or alt');
    const fig = art.getBoundingClientRect();
    if (fig.bottom > box.bottom + 1 || fig.top < box.top - 1 ||
        fig.left < box.left - 1 || fig.right > box.right + 1)
      failures.push(el.id + ' cropped art');
    if (art.classList.contains('full')) continue;
    const walk = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walk.nextNode()) {
      if (!walk.currentNode.textContent.trim()) continue;
      range.selectNodeContents(walk.currentNode);
      for (const r of range.getClientRects()) {
        if (r.right > fig.left + 1 && r.left < fig.right - 1 &&
            r.bottom > fig.top + 1 && r.top < fig.bottom - 1)
          failures.push(el.id + ' art collision');
      }
    }
  }
  return failures;
}"""


def settle(page):
    page.evaluate("document.fonts.ready")
    page.evaluate("Promise.all([...document.images].map(image => image.decode()))")


def words(text):
    # Paragraphs wrapping a float can be extracted in a different order.
    plain = unicodedata.normalize("NFKC", text).lower()
    return Counter(re.findall(r'[a-z0-9]+', plain))


def check_paper(page, entry, paper):
    # Check the printed result, including the final row, not just the CSS declaration.
    pix = page.get_pixmap()
    w, h = pix.width, pix.height
    edge = [(x, 0) for x in range(w)]
    edge.extend((x, h - 1) for x in range(w))
    edge.extend((x, y) for y in range(h) for x in (0, w - 1))
    if entry['paperArt']:
        # The top two corners of these illustrations contain unpainted paper.
        images = page.get_image_info()
        assert images, entry['id']
        x0, y0, x1, _ = map(round, images[0]['bbox'])
        edge.extend([(x0 + 3, y0 + 3), (x1 - 4, y0 + 3)])
    for x, y in edge:
        color = pix.pixel(x, y)
        assert color == paper, (entry['id'], x, y, color, paper)


def check_pdf(tab):
    tab.set_viewport_size({"width": 1440, "height": 900})
    tab.emulate_media(media='print')
    settle(tab)
    assert not (problems := tab.evaluate(MEASURE)), problems
    paper = tab.evaluate("getComputedStyle(document.body).getPropertyValue('--paper').trim()")
    rgb = tuple(bytes.fromhex(paper.removeprefix('#')))
    expected = tab.locator('.leaf').evaluate_all(r"""els => els.map(el => ({
        paperArt: !!el.querySelector('img.spot'),
        text: el.innerText, label: el.getAttribute('aria-label').replace(/^\d+\. /, ''),
        id: el.id, links: [...el.querySelectorAll('a')].map(a => a.hash.slice(1))
    }))""")
    data = tab.pdf(prefer_css_page_size=True, print_background=True, tagged=True)
    pdf = pymupdf.open(stream=data, filetype='pdf')
    assert len(pdf) == len(expected) == 42
    ids = [x['id'] for x in expected]
    assert ids[7:9] == list(CHARTS)
    bookmarks = []
    for i, (page, exp) in enumerate(zip(pdf, expected)):
        assert page.rect.width == page.rect.height == 612
        if exp['id'] in CHARTS:
            _, w, h, _ = CHARTS[exp['id']]
            img, = page.get_image_info()
            assert (img['width'], img['height']) == (w, h)
            rect = pymupdf.Rect(img['bbox'])
            assert page.rect.contains(rect) and rect.width >= 0.62 * page.rect.width
            assert abs(rect.width / rect.height - w / h) < 0.005
        check_paper(page, exp, rgb)
        missing = words(exp['text']) - words(page.get_text(flags=pymupdf.TEXT_INHIBIT_SPACES))
        assert not missing, (exp['id'], 'missing text', missing)
        dest = {link.get('page') for link in page.get_links()}
        assert dest == {ids.index(target) for target in exp['links']}, (exp['id'], dest)
        bookmarks.append([1 if exp['id'] in ('cover','back','dedication','begin','contents','crew')
                          or exp['id'] in expected[3]['links'] else 2, exp['label'], i+1])
    pdf.set_toc(bookmarks)
    pdf.set_metadata({**pdf.metadata, 'author': 'Mike Shaffer', 'title': tab.title()})
    if len(sys.argv) == 2:
        pdf.save(sys.argv[1], garbage=3, deflate=True)
        with pymupdf.open(sys.argv[1]) as saved:
            assert len(saved) == len(saved.get_toc()) == 42
            assert all(0 <= link['page'] < len(saved) for p in saved for link in p.get_links())
    print('PDF passed. All 42 pages, original charts, paper colors, text, sizes and destinations checked.')


def main():
    subprocess.run(['node', 'build-content-data.js', '--check'], cwd=ROOT, check=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        tab = browser.new_page(offline=True)
        errors = []
        tab.on('pageerror', lambda exc: errors.append(str(exc)))
        for mode in ('?wrap', ''):
            tab.goto(URL + mode)
            settle(tab)
            for width, height in VIEWPORTS:
                tab.set_viewport_size({'width': width, 'height': height})
                problems = tab.evaluate(MEASURE)
                if problems:
                    errors.append((mode or 'reader', width, problems))
            if mode:
                assert tab.locator('.spine').count() == 1
        assert tab.locator('.leaf').count() == 42
        assert tab.locator('.poem').count() == 5
        assert tab.locator('.stanza span').count() == sum(
            len(re.findall(r'^\*[^*]+\*$', f.read_text(), re.M))
            for f in (ROOT / 'content').glob('*.md') if 'type: poem' in f.read_text())
        assert not errors, errors
        tab.set_viewport_size({'width': 375, 'height': 812})
        assert tab.locator('#anatomy + #truck').count() == 1
        for key, (name, w, h, digest) in CHARTS.items():
            assert sha256((ROOT / 'assets/illustrations' / name).read_bytes()).hexdigest() == digest
            tab.locator(f'.contents a[href="#{key}"]').click()
            tab.locator(f'#{key} button').click()
            zoom = tab.locator('#detail img')
            assert zoom.is_visible() and name in zoom.get_attribute('src')
            assert zoom.bounding_box()['width'] > tab.locator(f'#{key} img').bounding_box()['width']
            tab.locator('#detail button').click()
            assert not zoom.is_visible()
        for target in ('urgent', 'contents', 'practice', 'cover'):
            tab.locator(f'.shortcuts a[href="#{target}"]').click()
            assert 0 <= tab.locator('#' + target).bounding_box()['y'] <= 100
        print(f'Reader and jacket passed at {len(VIEWPORTS)} viewport sizes.')
        check_pdf(tab)
        browser.close()


if __name__ == '__main__':
    main()
