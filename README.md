# The Big Wobbly Book of Skateboarding

A 56-page picture book by Mike Shaffer that teaches kids to skateboard. Open [index.html](index.html) with its assets beside it. The reader works offline. Select a page number to return to the contents or **Jacket** to see the back, spine and front together.

Everybody follows Kitty through the same lesson. The class yells “Bend your knees!” whenever somebody rolls, and the reader helps cheer Kitty on. Everyone can skate, so the book is for little kids, big kids and the grown-ups beside them. The practice games build on what a rider can already do, with a grown-up there to help.

## Editing the book

The [manifest](content/manifest.json) orders the 56 pages, including the covers. The spine is used only in the jacket preview. Each page has a stable ID for links. Numbered Markdown files supply the text, illustration path and alt text. The earlier editorial reviews in [content/notes](content/notes/) refer to the draft’s filenames and numbering.

Run `node build-content-data.js` after editing the manuscript. Commit the regenerated `content-data.js` with the source changes. Run `node build-content-data.js --check` to verify the manifest, page sequence, assets, links and generated copy.

- The safety small print on page 4 comes from `smallprint` in that page’s settings. The note to grown-ups on page 3 says the same thing in everyday words. Change them together, and have a publishing lawyer approve both before print.
- Write like somebody telling a story to a kid. Use whole sentences. The characters ask the questions and tell the jokes. The narrator doesn’t quiz the reader or answer its own questions.
- Big letters are only for yelling. They’re on pages 21, 28, 29, 38, 41 and 43.
- “Bend your knees!” is the refrain. Page 18 sets it up. Everybody yells it on pages 28, 40 and 43, and it’s already a line in Mike’s poem on page 45. Duck’s “very important rock” starts on page 3 and pays off on page 42. The worm has no toes on page 14 and no knees on page 43.
- Some lines set up later ones, so change them together. On page 5, Bunny has fallen down more than anybody and one of Kitty’s feet always slips off the board. Turtle saves a hooray on page 31, and the reader lets one out on page 41. Squirrel is done “forever” on page 32 and back on page 36. She counts ten petals on page 33, and Bunny knows the number on page 44.
- The dedication and the poems on pages 15, 23, 44, 45 and 47 are built on Mike’s original lines. He asked for three of them to stay in his words: “Get small. Get round. Protect your crown.” on page 23, “You fell. I saw.” through “You are tougher than you thought” on page 44, and “Every push is forward” through “tell someone someday” on page 45. The story ends on “However wobbly, you belong,” and “LOOK at their face” comes right after it for the grown-ups. Both are author decisions in the [editorial review](content/notes/editorial-review-synthesis.md).
- Use one blank line between paragraphs. On a poem page, each line is a verse line and a blank line starts a stanza.
- A bold block is a heading. A capitalized chapter marker followed by an italic block makes a chapter opening.
- Use `- ` for list items, `> ` for a grown-up note and `~~ ` for something yelled in big letters.
- Place `![art]` between paragraphs. Set `art` to `side` or `center` and set `width` to a percentage of the text area. Cover and dedication art fill the page automatically.
- Set the page color once with `--paper` in `styles.css`. Use transparent space around each illustration so that the same paper shows through on the cover, dedication and interior pages.
- References use page IDs, as in `[first aid](#urgent)`. The contents list uses `toc: yes` and the page label.

## Editing the illustrations

All 53 illustrations are standalone SVGs in [assets/illustrations](assets/illustrations/). The book uses only the SVG files. Each one can be opened directly in a vector editor. Keep its viewBox and transparent margins when making changes.

The [original art branch](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets/illustrations) supplies the first picture of Turtle and the board for page 7, and the references for the [skateboard](assets/illustrations/chart-board.svg) and [truck](assets/illustrations/chart-truck.svg) on facing pages 8 and 9. The three source PNGs are unchanged. The hardware was redrawn in named groups. The original lettering and arrows were traced as separate curves. Find them in the `original-lettering` group. To see the details, select either anatomy diagram, the skatepark route or a footwork sequence. This includes Kitty’s turn, the switch diagram and the ollie.

The characters are the ones from Mike’s animated Baby Skate Bunny series, posed again for each page. That’s 41 pictures. The other 12 are diagrams and objects: pages 8, 9, 11, 13, 16, 18, 19, 25, 27, 44, 52 and 55. Go back to the series before you change a face, a body or a color, so the book and the show keep matching. Mike’s [first drawings for the book](https://github.com/banddude/the-big-wobbly-book-of-skateboarding/tree/eeac765cda22419a6f2d1ab94aa20b3eb965d5d6/assets) are still in the archive.

Each picture keeps its characters in named groups, such as `k1-bunny` or `k2-kitty`. Every outline on a character is the same dark brown, `#302420`, and the bigger shapes have a soft gradient. A character’s arms share one gradient with the body, so there’s no seam at the shoulder.

- **Gear.** Everyone who skates wears a helmet, elbow pads, wrist guards and knee pads, on the board and off it. On page 2 Bunny is only resting, so her hood is up and her helmet is off. On page 10 Kitty has it all wrong on purpose: her helmet is on her tail, one elbow pad is on her head and the other is in Bunny’s paw. Jay flies and wears none. Turtle’s dad isn’t riding, so he wears none.
- **Turtle’s dad.** He’s a grown-up, on pages 17, 29, 36 and 46. He’s taller than the kids, with a smaller head on a real neck, darker skin, bushy brows and a brown mustache.
- **Arms.** Arms are the show’s own, always the same length, with one smooth line from the neck over the shoulder. If a paw can’t reach something, move the character closer. Don’t stretch the arm.
- **Elbow pads.** The hard cap goes on the outside of the bend. When we see the inside of an arm, we see the soft sleeve, and the cap only shows past the edge. From behind, on pages 6 and 56, the caps face us.
- **Helmets.** The straps come down each side of the head and go under the chin, with a small buckle on one side. Bunny’s go over her hood. Nothing crosses the face. From the side, on pages 6, 7 and 56, the strap starts under the helmet, in front of the ear, and goes under the chin.
- **Feet.** Toes point at the reader when somebody stands or coasts, as page 27 teaches. On page 26 the front shoe points at the nose for the push. Everyone wears white shoes with soles in their own color, except Duck, whose webbed toes point at the reader too.
- **Knees.** Bunny bends hers on pages 28 and 43, because everybody’s yelling at her to. On page 29 Duck is still squatting on the sidelines.
- **The ollie.** Page 53 shows three steps. Bunny crouches with her back foot on the tail. She jumps, front knee first, and the tail pops off the ground last. Then her front foot goes forward and the board is level.
- **Colors.** Bunny is coral, Kitty lilac, Squirrel blue, Turtle teal and Duck apricot. The same color goes on the helmet, pads and soles. Bunny’s helmet has a heart. The objects and diagrams on pages 11, 13, 16, 18, 19, 25, 27, 44, 52 and 55 use the show’s colors, too. The left shoe stays mint and the right shoe stays pink, because page 27 says so. The charts on pages 8 and 9 keep the colors of the original art.
- **The board and the ramp.** On page 8 the riser pad and the baseplate under it line up, with four bolt holes each. The four holes in the griptape sit in the middle of the front half, halfway between the edges. The back of the board is plain, as in the original art. Pages 36 and 37 show the same wooden ramp. On page 37 the dots run from the top of the ramp, around the box and through Duck’s empty spot, as the words say.
- **Things to keep.** Bunny gives a thumbs-up on pages 5, 17, 41 and 54. Page 40 shows the crack, leaf and shoes in close-up, and page 41 gives the full turn to Kitty. The worm is on pages 14, 18, 43 and 55. Pages 33, 44 and 45 use the same pair of daisies. On page 56 the empty yellow helmet is the spot that Bunny saved.

The anatomy diagrams, the gear and the board on the grass keep their traced contours. The PNGs and JPEGs in the archive are references. The reader and PDFs use the SVG artwork.

- Run `node art/draw.js --check` to compare all 53 drawings with [their SHA-256 digests](art/masters.json). The command only reads the files. After an intentional edit, inspect the drawing on its page and update the corresponding digest.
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
