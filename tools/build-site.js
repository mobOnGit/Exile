// Copies only the files the hosted app needs into ./site: `node tools/build-site.js`
// The service worker's cache name is derived from the contents, so every changed
// build replaces the old offline cache on installed phones.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const out = path.join(root, 'site');
const FILES = ['index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];

const hash = crypto.createHash('sha256');
for (const f of FILES) hash.update(fs.readFileSync(path.join(root, f)));
const version = hash.digest('hex').slice(0, 10);

fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(out, f));

const sw = path.join(out, 'sw.js');
const src = fs.readFileSync(sw, 'utf8');
const stamped = src.replace("'exile-v1'", `'exile-${version}'`);
if (stamped === src) throw new Error('Cache name not found in sw.js');
fs.writeFileSync(sw, stamped);
console.log(`Built site/ (version ${version})`);
