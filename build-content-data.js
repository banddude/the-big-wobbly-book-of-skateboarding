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
// The read-aloud follows the same cast and art. A bare heading uses the
// full page's words. A heading can also specify a larger picture or new copy.
const story = read('content/story.md').trim().split(/^## /m).slice(1).map(entry => {
  const [heading, ...lines] = entry.trim().split('\n');
  const [id, width, extra] = heading.split(/ +/);
  const source = Object.values(files).find(page => page.id === id);
  if (!source?.img || extra || (width && !/^(100|[1-9]\d?)$/.test(width)))
    throw Error('Invalid read-aloud heading ' + heading);
  const body = lines.join('\n').trim();
  if (body && (body.match(/!\[art\]/g) || []).length !== Number(Boolean(source.art)))
    throw Error('Check read-aloud art placement for ' + id);
  return {id, ...(width && {width}), ...(body && {body})};
});
if (story.length !== 36 || new Set(story.map(p => p.id)).size !== story.length ||
    story[0].id !== 'cover' || story.at(-1).id !== 'back')
  throw Error('Check the read-aloud sequence');
const output = '// Generated from content/ by node build-content-data.js\nconst CONTENT_DATA = ' +
  JSON.stringify({ manifest, files, story }, null, 2) + ';\n';
const target = path.join(__dirname, 'content-data.js');
if (process.argv.includes('--check')) {
  if (read('content-data.js') !== output) throw Error('Run node build-content-data.js and commit the updated copy');
} else fs.writeFileSync(target, output);
console.log(count + ' guide pages and ' + story.length + ' read-aloud pages checked.');
