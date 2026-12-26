"""Check the reader offline, optionally exporting a square, linked reading copy."""
from pathlib import Path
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
VIEWPORTS = [(320, 640), (375, 812), (390, 844), (430, 932), (568, 320),
             (667, 375), (768, 1024), (844, 390), (1024, 768), (1180, 820),
             (1280, 800), (1440, 900)]
MEASURE = """() => {
  const failures = [];
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width + 1) failures.push('horizontal scroll');
  for (const el of document.querySelectorAll('.leaf')) {
    const pg = el.firstElementChild;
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


def check_pdf(tab):
    tab.set_viewport_size({"width": 1440, "height": 900})
    tab.emulate_media(media='print')
    settle(tab)
    assert not (problems := tab.evaluate(MEASURE)), problems
    expected = tab.locator('.leaf').evaluate_all(r"""els => els.map(el => ({
        text: el.innerText, label: el.getAttribute('aria-label').replace(/^\d+\. /, ''),
        id: el.id, links: [...el.querySelectorAll('a')].map(a => a.hash.slice(1))
    }))""")
    data = tab.pdf(prefer_css_page_size=True, print_background=True, tagged=True)
    pdf = pymupdf.open(stream=data, filetype='pdf')
    assert len(pdf) == len(expected) == 40
    ids = [x['id'] for x in expected]
    bookmarks = []
    for i, (page, exp) in enumerate(zip(pdf, expected)):
        assert page.rect.width == page.rect.height == 612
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
            assert len(saved) == len(saved.get_toc()) == 40
            assert all(0 <= link['page'] < 40 for p in saved for link in p.get_links())
    print('PDF passed. All 40 pages, text, page sizes and destinations checked.')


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
        assert tab.locator('.leaf').count() == 40
        assert tab.locator('.poem').count() == 5
        assert tab.locator('.stanza span').count() == sum(
            len(re.findall(r'^\*[^*]+\*$', f.read_text(), re.M))
            for f in (ROOT / 'content').glob('*.md') if 'type: poem' in f.read_text())
        assert not errors, errors
        tab.set_viewport_size({'width': 375, 'height': 812})
        for target in ('urgent', 'contents', 'practice', 'cover'):
            tab.locator(f'.shortcuts a[href="#{target}"]').click()
            assert 0 <= tab.locator('#' + target).bounding_box()['y'] <= 100
        print(f'Reader and jacket passed at {len(VIEWPORTS)} viewport sizes.')
        check_pdf(tab)
        browser.close()


if __name__ == '__main__':
    main()
