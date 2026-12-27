#!/usr/bin/env node
'use strict';
// Compatibility with the former build command. The SVGs are the originals.
// Running this script must never replace the artwork with another cast.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const editionB = require('./edition-b.json');
const folder = path.join(__dirname, '..', 'assets', 'illustrations');
const files = fs.readdirSync(folder).filter(n => n.endsWith('.svg'));
if (files.length !== 53 || Object.keys(editionB).length !== 38) throw Error('Check the illustration inventory');
for (const [name, digest] of Object.entries(editionB)) {
  const data = fs.readFileSync(path.join(folder, name));
  if (createHash('sha256').update(data).digest('hex') !== digest) {
    throw Error(name + ' has changed since edition B. Check the artwork before updating its digest.');
  }
}
console.log('38 original edition B files matched. Edit the remaining 15 SVGs directly. No art was overwritten.');
