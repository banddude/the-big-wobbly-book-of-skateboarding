#!/usr/bin/env node
// Make a single editable SVG with one named layer per illustration.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const manifest = JSON.parse(read('content/manifest.json'));
const figures = manifest.flatMap(file => {
  const source = read('content/' + file).split('\n---\n')[0];
  const meta = field => source.match(new RegExp('^' + field + ': (.+)$', 'm'))?.[1];
  if (!meta('img')) return [];
  const svg = read(meta('img')).trim();
  const [, body] = svg.match(/^<svg\b[^>]*>([\s\S]*)<\/svg>$/);
  const [x, y, w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  if (x !== 0 || y !== 0 || !w || !h) throw Error('Check viewBox of ' + file);
  const num = meta('page').padStart(2, '0');
  const title = num + '  ' + escape(meta('label'));
  return [{ prefix: 'p' + num, title, w, h, body, evenOdd: svg.split('>',1)[0].includes('fill-rule="evenodd"') }];
});

// Keep groups of related scenes together. Each image retains its own proportions.
const rows = [4, 4, 4, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4];
if (figures.length !== rows.reduce((a, b) => a + b)) throw Error('Update the art sheet layout');
const width = 4400, gap = 54, margin = 18;
const layers = [];
// Inkscape displays these labels in its Layers and Objects panel.
function partLabel(part) {
  const cast = { B: 'Bunny', S: 'Squirrel', K: 'Kitty' };
  const duck = ['ride', 'stand', 'pebble', 'watch', 'lunch', 'low', 'shirts', 'plan', 'class'];
  if (duck.includes(part)) return 'Duck ' + part;
  return part.replace(/^([BSK])-/, (_, code) => cast[code] + ' ')
    .replaceAll('-', ' ').replace(/^./, c => c.toUpperCase());
}
let top = 0;
for (const size of rows) {
  const row = figures.splice(0, size);
  const height = (width - (size - 1) * gap - 2 * size * margin) /
    row.reduce((sum, f) => sum + f.w / f.h, 0);
  let left = 0;
  for (const f of row) {
    const { prefix, title } = f;
    const scale = height / f.h;
    const pageW = f.w * scale + 2 * margin;
    // Localize paint servers, reusable parts and their references across pages.
    const content = f.body.replace(/\bid="([^"]+)"/g, 'id="' + prefix + '-$1"')
      .replace(/url\(#/g, 'url(#' + prefix + '-')
      .replace(/href="#/g, 'href="#' + prefix + '-')
      .replace(/<g data-part="([^"]+)"/g, (tag, part) =>
        tag + ' inkscape:label="' + escape(partLabel(part)) + '"');
    layers.push('  <g id="art-' + prefix + '" inkscape:groupmode="layer" inkscape:label="' +
      title + '" transform="translate(' + (left + margin) + ' ' + (top + margin) + ') scale(' +
      scale + ')"' + (f.evenOdd ? ' fill-rule="evenodd"' : '') +
      '>\n' + content.trim() + '\n  </g>');
    left += pageW + gap;
  }
  top += height + 2 * margin + gap;
}
const height = Math.ceil(top - gap);
const sheet = [
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"',
  '  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"',
  '  xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"',
  '  width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height +
     '" style="background-color:#fff9eb">',
  '  <title>The Big Wobbly Book of Skateboarding · Mike Shaffer</title>',
  '  <desc>All 53 illustrations in reading order. Layer names start with the book page.</desc>',
  '  <sodipodi:namedview id="pages" pagecolor="#fff9eb" inkscape:current-layer="art-p01">',
  '  </sodipodi:namedview>', ...layers, '</svg>', ''
].join('\n');
if (!process.argv[2]) throw Error('Provide an output filename for the SVG art sheet');
fs.writeFileSync(process.argv[2], sheet);
console.log(layers.length + ' illustration layers exported.');
