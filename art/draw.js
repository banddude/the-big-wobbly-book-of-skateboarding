#!/usr/bin/env node
'use strict';
// Protect the editable SVGs when an older workflow runs the former build command.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const masters = require('./masters.json');
const folder = path.join(__dirname, '..', 'assets', 'illustrations');
const files = fs.readdirSync(folder).filter(n => n.endsWith('.svg'));
if (files.length !== 53 || Object.keys(masters).length !== 53) throw Error('Check the illustration inventory');
for (const [name, digest] of Object.entries(masters)) {
  const data = fs.readFileSync(path.join(folder, name));
  if (createHash('sha256').update(data).digest('hex') !== digest) {
    throw Error(name + ' has changed. Check the artwork before updating its digest.');
  }
}
console.log('All 53 illustration masters matched. No art was overwritten.');
