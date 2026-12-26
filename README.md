# The Big Wobbly Book of Skateboarding

A read-aloud beginner’s guide by Mike Shaffer. Open [index.html](index.html) locally with its assets beside it. The reader works offline. Select **Jacket** to see the back, spine and front as one spread. Select a page number to return to the contents.

## Editing the book

The [manifest](content/manifest.json) orders the 42 pages, including the covers. The spine is used only in the jacket preview. Each page has a stable ID for links. Numbered Markdown files supply the text, illustration path and alt text. The earlier editorial reviews in [content/notes](content/notes/) refer to the draft’s filenames and numbering.

Run `node build-content-data.js` after editing the manuscript. Commit the regenerated `content-data.js` with the source changes. Run `node build-content-data.js --check` to verify the manifest, page sequence, assets, links and generated copy.

- Use one blank line between paragraphs. On a poem page, each line is a verse line and a blank line starts a stanza.
- A bold block is a heading. A capitalized chapter marker followed by an italic block makes a chapter opening.
- Use `- ` for list items, `> ` for a grown-up note and `~~ ` for a pull quote.
- Place `![art]` between paragraphs. Set `art` to `side` or `center` and set `width` to a percentage of the text area. Cover and dedication art fill the page automatically.
- Set the page color once with `--paper` in `styles.css`. The reader lets the paper show through the white backgrounds of JPEG illustrations, including the cover and dedication. The transparent PNG originals and SVG diagrams retain their own colors. Keep the top corners of new JPEG illustrations clear for the proof check.
- References use page IDs, as in `[first aid](#urgent)`. The contents list uses `toc: yes` and the page label.

## Illustration references

The [original art branch](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets/illustrations) supplies Turtle on page 7 and the complete [skateboard](assets/illustrations/chart-board.png) and [truck](assets/illustrations/chart-truck.png) drawings on facing pages 8 and 9. All three PNG files are unchanged. The contents links to both charts. Select either picture in the reader to enlarge it.

The cover and story scenes use the soft plum outlines, shaded edges and muted colors of the original illustrations. Keep Bunny in rose, Kitty in lilac, Squirrel in blue, Turtle in teal and Duck in apricot. The earlier classroom and safety group PNGs remain in the assets folder. The stance and braking diagrams use editable SVGs to preserve precise foot placement.

## Checking the reader and making a PDF

With Node.js and Python 3.10 or newer, run these commands in a virtual environment.

```sh
python -m pip install playwright pymupdf
python -m playwright install chromium
python tests/proof.py
python tests/proof.py reading-copy.pdf
```

The optional `CHROMIUM` environment variable points to an existing browser executable. The check loads the book and jacket offline across phone, tablet and desktop sizes. It checks layout, numbered headings, internal links, verse breaks, the exported text and page size, and the actual paper color along the page edges and in illustration corners. It also checks the two original chart files against their hashes, opens each in the reader and verifies the embedded dimensions and aspect ratios in the PDF. The second invocation writes a bookmarked 8½-inch square reading copy. A printer’s bleed, binding and spine specifications are separate from this preview.

## Editorial references

[Skateboarding, safety and first aid sources](content/notes/safety-sources.md) document the U.S. guidance and historical references. The first aid section on pages 36–37 still needs clinical review before publication.

The illustrations extend the original Baby Skate Bunny artwork with AI-assisted scenes. Local Fraunces and Nunito font subsets are distributed under their respective [Fraunces](assets/fonts/fraunces-OFL.txt) and [Nunito](assets/fonts/nunito-OFL.txt) licenses.
