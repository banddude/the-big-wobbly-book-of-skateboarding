"""Check the reader offline, optionally exporting a square, linked reading copy."""
from pathlib import Path
from hashlib import sha256
import os
import sys
import tempfile
import subprocess
import re
from collections import Counter
import unicodedata
import xml.etree.ElementTree as ET
import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = (ROOT / 'index.html').as_uri()
# The original artwork remains available beside the vector redraws.
CHARTS = {
    'anatomy': ('chart-board.svg', 900, 622, 'b8578b95e8674a606ce167d45662e8ce8aebffd4d050202f9b3f640fbccb5b85'),
    'truck': ('chart-truck.svg', 881, 900, '8cc195d67ce4fed11fbf030b3793994363cd07bfc1727f52c46586ada14e5783'),
}
LABELS = {
    'chart-board.svg': 'Hardware Griptape Deck Riser-Pad Wheel Truck Bearing',
    'chart-truck.svg': ('Kingpin-nut Top-washer Top-bushing Axle Axle-nut Hanger '
                        'Bottom-bushing Bottom-washer Kingpin Baseplate'),
}


def check_vectors(tab):
    paths = tab.locator('.leaf img').evaluate_all(
        "images => images.map(img => img.getAttribute('src').split('?')[0])")
    assert len(paths) == len(set(paths)) == 53
    assert {ROOT / path for path in paths} == set((ROOT / 'assets/illustrations').glob('*.svg'))
    # Inspect the combined master too. Namespacing is essential when many
    # drawings have their own gradients and reusable components.
    with tempfile.TemporaryDirectory() as tmp:
        sheet = Path(tmp) / 'sheet.svg'
        subprocess.run(['node', 'export-art.js', str(sheet)], cwd=ROOT, check=True)
        master = ET.parse(sheet).getroot()
        layer_ids = ['art-p' + num.zfill(2) for num in tab.locator('.leaf').evaluate_all(
            "els => els.map((el, i) => el.querySelector('img') ? String(i + 1) : '').filter(Boolean)")]
        layers = master.findall('{*}g')
        assert [layer.get('id') for layer in layers] == layer_ids
        assert all(layer.get('{http://www.inkscape.org/namespaces/inkscape}groupmode') == 'layer'
                   for layer in layers)
    for path in paths + ['sheet.svg']:
        asset = ROOT / path
        assert asset.suffix == '.svg', path
        svg = master if path == 'sheet.svg' else ET.parse(asset).getroot()
        assert svg.get('viewBox') and svg.find('{*}title') is not None, path
        names = [el.get('id') for el in svg.iter() if el.get('id')]
        ids = set(names)
        assert len(names) == len(ids), (path, 'duplicate ID')
        assert svg.findall('.//{*}path'), path
        for el in svg.iter():
            tag = el.tag.split('}')[-1]
            assert all('data:' not in value for value in el.attrib.values()), (path, tag)
            assert tag not in ('image', 'feImage', 'filter', 'foreignObject',
                               'script', 'style', 'text'), (path, tag)
            for attr, value in el.attrib.items():
                if attr.split('}')[-1] == 'href':
                    assert value.startswith('#') and value[1:] in ids, (path, value)
                for ref in re.findall(r'url\(([^)]+)\)', value):
                    assert ref.startswith('#') and ref[1:] in ids, (path, ref)
        for label in LABELS.get(asset.name, '').split():
            for suffix in ('', '-pointer'):
                ident = f'letter-{label}{suffix}'
                mark = svg.find(f'.//{{*}}path[@id="{ident}"]')
                assert mark is not None and mark.get('d'), (path, ident)
    original = ROOT / 'assets/illustrations/04-turtle.png'
    assert sha256(original.read_bytes()).hexdigest() == (
        '72d1c1ebf8b55e18b675b233e03c569b177c43d962d352d301938da424beea48')
    print('All 53 standalone SVGs, the layered sheet and both sets of lettering and arrows passed.')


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
    if entry.get('art') and entry['id'] not in CHARTS and entry['id'] != 'parts':
        x0, y0, x1, _ = map(round, entry['art'])
        edge.extend([(x0 + 3, y0 + 3), (x1 - 4, y0 + 3)])
    for x, y in edge:
        color = pix.pixel(x, y)
        assert color == paper, (entry['id'], x, y, color, paper)


def check_pdf(tab, output=None, *, story=False):
    tab.set_viewport_size({"width": 1440, "height": 900})
    tab.emulate_media(media='print')
    settle(tab)
    assert not (problems := tab.evaluate(MEASURE)), problems
    paper = tab.evaluate("getComputedStyle(document.body).getPropertyValue('--paper').trim()")
    rgb = tuple(bytes.fromhex(paper.removeprefix('#')))
    expected = tab.locator('.leaf').evaluate_all(r"""els => els.map(el => {
        const box = el.getBoundingClientRect();
        const art = el.querySelector('img')?.getBoundingClientRect();
        return {
        art: art && [art.left-box.left, art.top-box.top, art.right-box.left, art.bottom-box.top]
          .map(n => n * 72/96),
        text: el.innerText, label: el.getAttribute('aria-label').replace(/^\d+\. /, ''),
        id: el.id, links: [...el.querySelectorAll('a')].map(a => a.hash.slice(1))
    }})""")
    data = tab.pdf(prefer_css_page_size=True, print_background=True, tagged=True)
    pdf = pymupdf.open(stream=data, filetype='pdf')
    count = 36 if story else 56
    assert len(pdf) == len(expected) == count
    ids = [x['id'] for x in expected]
    if not story:
        assert ids[7:9] == list(CHARTS)
    pairs = [('listen','first'), ('hard','sit'), ('kitty','fear'), ('again','nice'),
             ('end','more'), ('belong','home'), ('parents','look')]
    for left, right in pairs + ([] if story else [('anatomy','truck')]):
        pos = ids.index(left)
        assert pos % 2 == 1 and ids[pos+1] == right, (left, right)
    bookmarks = []
    for i, (page, exp) in enumerate(zip(pdf, expected)):
        assert page.rect.width == page.rect.height == 612
        # get_image_info() includes synthetic samples of PDF gradient shadings.
        # Inspect actual image resources and drawing operators, including inline images.
        assert not page.get_images(full=True), (exp['id'], 'bitmap object in the PDF')
        ops = Counter(item[0] for item in page.get_bboxlog())
        assert not ops['fill-image'], (exp['id'], 'bitmap painted in the PDF')
        if exp.get('art'):
            assert ops['fill-shade'], (exp['id'], 'missing vector shading')
            rect = pymupdf.Rect(exp['art'])
            curves = [obj for obj in page.get_cdrawings()
                      if rect.intersects(obj['rect'])
                      and any(item[0] == 'c' for item in obj['items'])]
            assert len(curves) >= 15, (exp['id'], 'missing vector curves', len(curves))
        if exp['id'] in CHARTS:
            _, w, h, _ = CHARTS[exp['id']]
            assert page.rect.contains(rect) and rect.width >= 0.62 * page.rect.width
            assert abs(rect.width / rect.height - w / h) < 0.005
            bounds = pymupdf.Rect()
            for obj in curves:
                bounds |= pymupdf.Rect(obj['rect'])
            assert bounds.width > rect.width * .94 and bounds.height > rect.height * .94
        check_paper(page, exp, rgb)
        missing = words(exp['text']) - words(page.get_text(flags=pymupdf.TEXT_INHIBIT_SPACES))
        assert not missing, (exp['id'], 'missing text', missing)
        dest = {link.get('page') for link in page.get_links()}
        assert dest == {ids.index(target) for target in exp['links']}, (exp['id'], dest)
        bookmarks.append([1 if story or exp['id'] in ('cover','back','dedication','begin','contents','crew')
                          or exp['id'] in expected[3]['links'] else 2, exp['label'], i+1])
    pdf.set_toc(bookmarks)
    pdf.set_metadata({**pdf.metadata, 'author': 'Mike Shaffer', 'title': tab.title()})
    if output:
        pdf.save(output, garbage=3, deflate=True)
        with pymupdf.open(output) as saved:
            assert len(saved) == len(saved.get_toc()) == count
            assert all(saved.xref_get_key(i, 'Subtype')[1] != '/Image'
                       for i in range(1, saved.xref_length()))
            assert all(0 <= link['page'] < len(saved) for p in saved for link in p.get_links())
    print(f'PDF passed. All {count} pages, vector art, paper colors, text, sizes and destinations checked.')


def main():
    subprocess.run(['node', 'build-content-data.js', '--check'], cwd=ROOT, check=True)
    subprocess.run(['node', 'art/draw.js', '--check'], cwd=ROOT, check=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),
                                     args=['--disable-gpu'])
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
        assert tab.locator('.leaf').count() == 56
        check_vectors(tab)
        assert tab.locator('.poem').count() == 6
        assert tab.locator('#home .finish').inner_text().lower() == 'the end'
        poems = tab.locator('.stanza').all_text_contents()
        assert tab.locator('.stanza span').count() == sum(
            len(re.findall(r'^\*[^*]+\*$', f.read_text(), re.M))
            for f in (ROOT / 'content').glob('*.md') if 'type: poem' in f.read_text())
        assert not errors, errors
        tab.set_viewport_size({'width': 375, 'height': 812})
        assert tab.locator('#anatomy + #truck').count() == 1
        for key, (name, w, h, digest) in CHARTS.items():
            source = (ROOT / 'assets/illustrations' / name).with_suffix('.png')
            assert sha256(source.read_bytes()).hexdigest() == digest
            img = tab.locator(f'#{key} img')
            assert img.evaluate('el => [el.naturalWidth, el.naturalHeight]') == [w, h]
            tab.locator(f'.contents a[href="#{key}"]').click()
            tab.locator(f'#{key} button').click()
            zoom = tab.locator('#detail img')
            zoom.wait_for(state='visible')
            assert zoom.is_visible() and name in zoom.get_attribute('src')
            assert zoom.bounding_box()['width'] > tab.locator(f'#{key} img').bounding_box()['width']
            tab.locator('#detail button').click()
            assert not zoom.is_visible()
        for key in ('stance', 'exit', 'feet', 'stop', 'rules', 'again', 'tricks'):
            button = tab.locator(f'#{key} img[role="button"]')
            button.focus()
            button.press('Enter')
            zoom = tab.locator('#detail img')
            zoom.wait_for(state='visible')
            assert zoom.is_visible() and zoom.get_attribute('src') == button.get_attribute('src')
            assert zoom.bounding_box()['width'] > button.bounding_box()['width']
            tab.keyboard.press('Escape')
            assert not zoom.is_visible()
        for target in ('urgent', 'contents', 'practice', 'cover'):
            tab.locator(f'.shortcuts a[href="#{target}"]').click()
            assert 0 <= tab.locator('#' + target).bounding_box()['y'] <= 100
        print(f'Reader and jacket passed at {len(VIEWPORTS)} viewport sizes.')
        check_pdf(tab, sys.argv[1] if len(sys.argv) > 1 else None)
        tab.emulate_media(media='screen')
        tab.locator('.mode-link').click()
        settle(tab)
        assert tab.locator('body.read-aloud .leaf').count() == 36
        assert tab.locator('.leaf img').count() == 36
        assert tab.locator('.finish').count() == 0
        assert tab.locator('.stanza').all_text_contents() == poems
        assert tab.locator('.poem').count() == 6
        for width, height in VIEWPORTS:
            tab.set_viewport_size({'width': width, 'height': height})
            issues = tab.evaluate(MEASURE)
            assert not issues, ('story', width, issues)
        print(f'Read-aloud passed at {len(VIEWPORTS)} viewport sizes.')
        check_pdf(tab, sys.argv[2] if len(sys.argv) > 2 else None, story=True)
        tab.emulate_media(media='screen')
        tab.locator('.mode-link').click()
        settle(tab)
        assert tab.locator('.leaf').count() == 56
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    main()
