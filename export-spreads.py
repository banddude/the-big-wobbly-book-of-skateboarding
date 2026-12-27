"""Make a facing-page reading copy with live links, bookmarks and vector art."""
from pathlib import Path
import argparse
import pymupdf as pdf


def arrange(source, output):
    if source.resolve() == output.resolve():
        raise ValueError('Choose a separate destination for the spreads')
    with pdf.open(source) as pages, pdf.open() as spreads:
        assert len(pages) in (36, 56)
        width, height = pages[0].rect.width, pages[0].rect.height
        numbers = [[0]] + [[i, i + 1] for i in range(1, len(pages) - 1, 2)] + [[len(pages) - 1]]
        positions = {}
        for pair in numbers:
            sheet = spreads.new_page(width=width * len(pair), height=height)
            for slot, number in enumerate(pair):
                assert pages[number].rect == pages[0].rect
                left = width * slot
                rect = pdf.Rect(left, 0, left + width, height)
                sheet.show_pdf_page(rect, pages, number)
                positions[number] = (sheet.number, left)
        # Page form XObjects contain the printing instructions. Recreate
        # the annotations separately in their new coordinate systems.
        for i, page in enumerate(pages):
            sheet_no, left = positions[i]
            for link in page.get_links():
                assert link['kind'] in (pdf.LINK_GOTO, pdf.LINK_NAMED) and link['page'] in positions
                target, offset = positions[link['page']]
                spreads[sheet_no].insert_link({
                    'kind': pdf.LINK_GOTO,
                    'from': link['from'] + (left, 0, left, 0),
                    'page': target, 'to': pdf.Point(offset, 0),
                })
        toc = []
        for level, name, number in pages.get_toc():
            target, offset = positions[number - 1]
            toc.append([level, name, target + 1, dict(kind=pdf.LINK_GOTO,
                        page=target, to=pdf.Point(offset, 0), zoom=0)])
        spreads.set_toc(toc)
        spreads.set_metadata({**pages.metadata, 'title': pages.metadata['title'] + ' · Facing pages'})
        spreads.save(output, deflate=True, garbage=3)
        with pdf.open(output) as saved:
            assert len(saved) == len(numbers) and len(saved.get_toc()) == len(pages)
            for i, pair in enumerate(numbers):
                sheet = saved[i]
                assert not sheet.get_images(full=True)
                assert not any(op[0] == 'fill-image' for op in sheet.get_bboxlog())
                actual = sorted(link['page'] for link in sheet.get_links())
                expected = sorted(positions[link['page']][0] for n in pair for link in pages[n].get_links())
                assert actual == expected
                for slot, n in enumerate(pair):
                    clip = pdf.Rect(slot * width, 0, (slot + 1) * width, height)
                    # Translating the right-hand form changes how the PDF
                    # renderer rounds a few antialiased edges and gradients.
                    left = sheet.get_pixmap(clip=clip).samples
                    right = pages[n].get_pixmap().samples
                    if left != right:
                        errors = [abs(a-b) for a, b in zip(left, right) if a != b]
                        assert len(left) == len(right) and max(errors) <= 10, n
                        assert sum(errors) / len(left) < .01, n
        print(f'Checked all {len(numbers)-2} spreads, both covers and all internal links.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    arrange(args.source, args.output)
