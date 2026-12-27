# The Big Wobbly Book of Skateboarding

A read-aloud beginner’s guide by Mike Shaffer. Open [index.html](index.html) locally with its assets beside it. The reader works offline. Select **Jacket** to see the back, spine and front as one spread. Select a page number to return to the contents.

## Editing the book

The [manifest](content/manifest.json) orders the 56 pages, including the covers. The spine is used only in the jacket preview. Each page has a stable ID for links. Numbered Markdown files supply the text, illustration path and alt text. The earlier editorial reviews in [content/notes](content/notes/) refer to the draft’s filenames and numbering.

Run `node build-content-data.js` after editing the manuscript. Commit the regenerated `content-data.js` with the source changes. Run `node build-content-data.js --check` to verify the manifest, page sequence, assets, links and generated copy.

- Use one blank line between paragraphs. On a poem page, each line is a verse line and a blank line starts a stanza.
- A bold block is a heading. A capitalized chapter marker followed by an italic block makes a chapter opening.
- Use `- ` for list items, `> ` for a grown-up note and `~~ ` for a pull quote.
- Place `![art]` between paragraphs. Set `art` to `side` or `center` and set `width` to a percentage of the text area. Cover and dedication art fill the page automatically.
- Set the page color once with `--paper` in `styles.css`. Use transparent space around each illustration so that the same paper shows through on the cover, dedication and interior pages.
- References use page IDs, as in `[first aid](#urgent)`. The contents list uses `toc: yes` and the page label.

## Editing the illustrations

All 53 illustrations are standalone SVGs in [assets/illustrations](assets/illustrations/). The book uses only the SVG files. Each one can be opened directly in a vector editor. Keep its viewBox and transparent margins when making changes. The cover and roll call have separate groups for all six characters.

The [original art branch](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets/illustrations) supplies the references for [Turtle](assets/illustrations/04-turtle.svg) on page 7 and the [skateboard](assets/illustrations/chart-board.svg) and [truck](assets/illustrations/chart-truck.svg) on facing pages 8 and 9. The three source PNGs are unchanged. The hardware was redrawn in named groups. The original lettering and arrows were traced as separate curves. Find them in the `original-lettering` group. Select either anatomy diagram, the stance, step-off, brake or foot-position drawings, or the skatepark route to enlarge it.

The [drawing source](art/) builds 49 illustrations from original paths and gradients. It reads no reference images. The characters share recurring features and equipment, with individual poses, expressions and props. For the casts on pages 1 and 5, each character has its own group. Keep Bunny in rose, Kitty in lilac, Squirrel in blue, Turtle in teal and Duck in apricot.

- Edit expressions in [bunny.js](art/bunny.js), [friends.js](art/friends.js), [birds.js](art/birds.js) and [turtle.js](art/turtle.js). [players.js](art/players.js) poses Bunny, Kitty and Squirrel. [gear.js](art/gear.js) supplies the shared board, shoes and pads.
- The detailed lessons live in [lesson.js](art/lesson.js), the park scenes in [triumph.js](art/triumph.js), the small stories in [vignettes.js](art/vignettes.js) and the closing ride in [ending.js](art/ending.js).
- Adjust placement in [scenes.js](art/scenes.js). Each entry in [frames.json](art/frames.json) gives the page illustration’s width and height followed by the drawing’s left, top, width and height. Run `node art/draw.js --fit` with Inkscape installed to remeasure after a change to the silhouette.
- Run `node art/draw.js` to regenerate the 49 scenes from source. This overwrites edits made directly to those SVGs. Run `node art/draw.js --check` to verify the checked-in copies without changing them. The anatomy, stance and braking diagrams are edited directly as SVGs. Their lettering is made of paths so the labels are independent of installed fonts.
- Run `node export-art.js Wobbly-Illustrations.svg` to make a sheet with one named layer per illustration in reading order. Each layer starts with the book page number.

## Checking the reader and making a PDF

With Node.js and Python 3.10 or newer, run these commands in a virtual environment.

```sh
python -m pip install playwright pymupdf
python -m playwright install chromium
python tests/proof.py
python tests/proof.py reading-copy.pdf
python export-spreads.py reading-copy.pdf facing-pages.pdf
```

The optional `CHROMIUM` environment variable points to an existing browser executable. The check loads the book and jacket offline across phone, tablet and desktop sizes. It checks layout, numbered headings, internal links, verse breaks, the exported text, page size and paper color. It verifies the three original PNGs against their hashes and checks all 17 labels and arrows on the two charts.

The spread export places the 54 interior pages in 27 pairs between standalone covers. It retains the original page geometry, checks all internal destinations and compares each rendered half with the corresponding single page. The single-page edition has the original reading order and tags.

The PDF check requires vector curves and shading on every illustrated page. It checks for raster objects and inline images in addition to testing the SVG sources. The proof command with an output filename writes a bookmarked 8½-inch square reading copy. A printer’s bleed, binding and spine specifications are separate from this preview.

## Editorial references

[Skateboarding, safety and first aid sources](content/notes/safety-sources.md) document the U.S. guidance and historical references. The first aid section on pages 48–49 still needs clinical review before publication.

The illustrations extend the original Baby Skate Bunny artwork with AI-assisted scenes. Local Fraunces and Nunito font subsets are distributed under their respective [Fraunces](assets/fonts/fraunces-OFL.txt) and [Nunito](assets/fonts/nunito-OFL.txt) licenses.
