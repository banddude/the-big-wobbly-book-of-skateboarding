# The Big Wobbly Book of Skateboarding

A 56-page picture book by Mike Shaffer that teaches kids to skateboard. Open [index.html](index.html) with its assets beside it. The reader works offline. Select a page number to return to the contents or **Jacket** to see the back, spine and front together.

Everybody follows Kitty through the same lesson. The reader makes the wheel noise, spots what the shoes are doing and helps cheer Kitty on. Everyone can skate, so the book is for little kids, big kids and the grown-ups beside them. The practice games build on what a rider can already do, with a grown-up there to help.

## Editing the book

The [manifest](content/manifest.json) orders the 56 pages, including the covers. The spine is used only in the jacket preview. Each page has a stable ID for links. Numbered Markdown files supply the text, illustration path and alt text. The earlier editorial reviews in [content/notes](content/notes/) refer to the draft’s filenames and numbering.

Run `node build-content-data.js` after editing the manuscript. Commit the regenerated `content-data.js` with the source changes. Run `node build-content-data.js --check` to verify the manifest, page sequence, assets, links and generated copy.

- The safety small print on page 4 comes from `smallprint` in that page’s settings. The note to grown-ups on page 3 says the same thing in everyday words. Change them together, and have a publishing lawyer approve both before print.
- The reader makes the wheel noise. Page 5 explains it. Pages 28, 29 and 43 use it, so spell it the same way there. Duck’s “very important rock” starts on page 3 and pays off on page 42.
- Some lines set up later ones, so change them together. On page 5, Bunny has fallen down more than anybody and one of Kitty’s feet always slips off the board. Turtle saves a hooray on page 31, and the reader lets one out on page 41. Squirrel is done “forever” on page 32 and back on page 36. She counts ten petals on page 33, and Bunny knows the number on page 44.
- The dedication and the poems on pages 15, 23, 44, 45 and 47 are built on Mike’s original lines. He asked for three of them to stay in his words: “Get small. Get round. Protect your crown.” on page 23, “You fell. I saw.” through “You are tougher than you thought” on page 44, and “Every push is forward” through “tell someone someday” on page 45. The story ends on “However wobbly, you belong,” and “LOOK at their face” comes right after it for the grown-ups. Both are author decisions in the [editorial review](content/notes/editorial-review-synthesis.md).
- Use one blank line between paragraphs. On a poem page, each line is a verse line and a blank line starts a stanza.
- A bold block is a heading. A capitalized chapter marker followed by an italic block makes a chapter opening.
- Use `- ` for list items, `> ` for a grown-up note and `~~ ` for a pull quote.
- Place `![art]` between paragraphs. Set `art` to `side` or `center` and set `width` to a percentage of the text area. Cover and dedication art fill the page automatically.
- Set the page color once with `--paper` in `styles.css`. Use transparent space around each illustration so that the same paper shows through on the cover, dedication and interior pages.
- References use page IDs, as in `[first aid](#urgent)`. The contents list uses `toc: yes` and the page label.

## Editing the illustrations

All 53 illustrations are standalone SVGs in [assets/illustrations](assets/illustrations/). The book uses only the SVG files. Each one can be opened directly in a vector editor. Keep its viewBox and transparent margins when making changes. The cover and roll call have separate groups for all six characters.

The [original art branch](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets/illustrations) supplies the references for [Turtle](assets/illustrations/04-turtle.svg) on page 7 and the [skateboard](assets/illustrations/chart-board.svg) and [truck](assets/illustrations/chart-truck.svg) on facing pages 8 and 9. The three source PNGs are unchanged. The hardware was redrawn in named groups. The original lettering and arrows were traced as separate curves. Find them in the `original-lettering` group. To see the details, select either anatomy diagram, the skatepark route or a footwork sequence. This includes Kitty’s turn and the switch diagram.

Baby Skate Bunny is traced from Mike’s [original drawings](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets) in every picture, so she keeps his shapes, faces and line. Go back to those drawings before you change her. The cover uses `cover`, the dedication `dedication`, the push `16-pushing`, the turn `18-carving`, the coasting pages `09-stance-panels`, the thumbs-up `10-kitty`, the clipboard `19-clipboard`, the helping paw `25-helping-up-bg`, the bandage scene `22-comfort`, the outstretched paw `24-fear`, the big laugh `29-joyface`, the wave `30-horizon`, the ollie `31-finale` and the back cover `99-sunset-bg`.

Her friends come from the same drawings. The riders on the cover are `31-finale`. The roll call and the crowd at the first ride are `21-ollie`. Kitty on the held board, in the close-ups and in her big turn is `10-kitty`, and behind the ramp she’s `24-fear`. Squirrel is `16-pushing` at the chalkboard and the park, `25-helping-up-bg` after her fall, `22-comfort` with her bandage and `12-tuck-roll` with her water. Turtle low on the grass is `30-horizon`. Everyone seen from behind is `99-sunset-bg`. Turtle’s dad has the eyebrows and nose from `28-parent`. Kitty stretched out on page 34 is the one pose Mike hasn’t drawn, so only her head is his.

Every pad in the book is the same simple shape: a soft sleeve around the joint and one rounded plate on the front, like Kitty’s in `15-fall-practice-bg`. Riders wear them on their knees in the color of their helmet. Duck’s knees are under his tummy. Off the board, pads are only for the gear pages and for Turtle when he gets low on the grass.

The character art uses editable shapes with curved outlines and gradient fills. Characters and props recur between pages. The earlier vector conversions of Turtle on page 7, the gear and the board on the grass retain traced contours. The PNGs and JPEGs in the archive are references. The reader and PDFs use the SVG artwork.

- Run `node art/draw.js --check` to compare all 53 drawings with [their SHA-256 digests](art/masters.json). The command only reads the files. After an intentional edit, inspect the drawing on its page and update the corresponding digest.
- When somebody rides, both shoes go across the board and the toes face the reader, as page 27 teaches. The front shoe points at the nose only for pushing and stopping. Bunny rides in her helmet, knee pads and white shoes with rose soles. Kitty’s soles are lilac and Squirrel’s are blue. On the dedication page she’s only resting, so she’s in her hood.
- Keep Bunny in rose, Kitty in lilac, Squirrel in blue, Turtle in teal and Duck in apricot. Page 40 shows the crack, leaf and shoes in close-up. Page 41 gives the full turn to Kitty. Pages 44 and 45 use the same pair of daisies.
- Run `node export-art.js Wobbly-Illustrations.svg` to make a single sheet with 53 named layers. Layer names start with the book page. When editing a layer, make the same change to its standalone SVG before exporting the sheet again.

## Checking the reader and making a PDF

With Node.js and Python 3.10 or newer, run these commands in a virtual environment.

```sh
python -m pip install playwright pymupdf
python -m playwright install chromium
python tests/proof.py
python tests/proof.py reading-copy.pdf
python export-spreads.py reading-copy.pdf facing-pages.pdf
```

The optional `CHROMIUM` environment variable points to an existing browser executable. The check loads the book and its jacket offline across phone, tablet and desktop sizes. It checks layout, numbered headings, internal links, verse breaks, the exported text, page size and paper color. It verifies the three original PNGs against their hashes and checks all 17 labels and arrows on the two charts.

The spread export puts 27 pairs of interior pages between standalone covers. It retains the original page geometry, checks all internal destinations and compares each rendered half with the corresponding single page. The single-page edition has the original reading order and tags.

The PDF check requires vector curves and shading on every illustrated page. It checks for raster objects and inline images in addition to testing the SVG sources. The proof command with an output filename writes a bookmarked 8½-inch square reading copy. A printer’s bleed, binding and spine specifications are separate from this preview.

## Editorial references

[Skateboarding, safety and first aid sources](content/notes/safety-sources.md) document the U.S. guidance and historical references. The first aid section on pages 48–49 still needs clinical review before publication.

The illustrations extend the original Baby Skate Bunny artwork with AI-assisted scenes. Local Fraunces and Nunito font subsets are distributed under their respective [Fraunces](assets/fonts/fraunces-OFL.txt) and [Nunito](assets/fonts/nunito-OFL.txt) licenses.
