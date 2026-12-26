#!/usr/bin/env node
// Offline copy of the source pages. Illustrations stay in assets/ alongside the HTML.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(read('content/manifest.json'));
const files = {};
const ids = new Set();
let count = 0;
for (const file of manifest) {
  const raw = read('content/' + file);
  const match = raw.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/);
  if (!match) throw Error('Missing frontmatter in ' + file);
  const [, head, body] = match;
  const meta = Object.fromEntries(head.split('\n').map(line => {
    const sep = line.indexOf(': ');
    if (sep < 1) throw Error('Bad header in ' + file);
    return [line.slice(0, sep), line.slice(sep + 2)];
  }));
  if (files[file] || !meta.label || !/^[a-z][a-z-]*$/.test(meta.id || '') || ids.has(meta.id))
    throw Error('Duplicate or missing filename, id or title in ' + file);
  ids.add(meta.id);
  if (meta.type !== 'spine' && Number(meta.page) !== ++count)
    throw Error('Incorrect page number in ' + file);
  if (meta.img && (!meta.alt || !fs.existsSync(path.join(__dirname, meta.img))))
    throw Error('Check image and alt text in ' + file);
  if (meta.img && !meta.img.endsWith('.svg'))
    throw Error('Use the editable SVG illustration in ' + file);
  if ((body.match(/!\[art\]/g) || []).length !== Number(Boolean(meta.art)) || (meta.art && !meta.img))
    throw Error('Check art placement in ' + file);
  if (/\[TBD\]|\*\[|<br\b/i.test(body)) throw Error('Unfinished text in ' + file);
  files[file] = { ...meta, body: body.trim() };
}
for (const { id, body } of Object.values(files)) {
  for (const [, target] of body.matchAll(/\]\(#([^)]+)\)/g)) {
    if (!ids.has(target)) throw Error('Missing link from ' + id + ' to ' + target);
  }
}
const output = '// Generated from content/ by node build-content-data.js\nconst CONTENT_DATA = ' +
  JSON.stringify({ manifest, files }, null, 2) + ';\n';
const target = path.join(__dirname, 'content-data.js');
if (process.argv.includes('--check')) {
  if (read('content-data.js') !== output) throw Error('Run node build-content-data.js and commit the updated copy');
} else fs.writeFileSync(target, output);
console.log(count + ' pages checked.');
