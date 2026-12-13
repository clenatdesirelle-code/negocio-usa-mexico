const fs = require('node:fs');
const path = require('node:path');
const { renderHeader } = require('../src/frontend/components/header');

const root = path.resolve(__dirname, '..');
const pages = [
  ['index.html', 'es', 'home'],
  ['en/index.html', 'en', 'home'],
  ['es/nosotros/index.html', 'es', 'about'],
  ['en/about-us/index.html', 'en', 'about'],
  ...['es', 'en'].flatMap((language) =>
    ['mexico-to-usa', 'uk-venture', 'middle-east', 'usa-to-mexico'].map((page) =>
      [`${language}/${page}/index.html`, language, page])),
];
const check = process.argv.includes('--check');
let changed = false;

for (const [file, language, page] of pages) {
  const filePath = path.join(root, file);
  const source = fs.readFileSync(filePath, 'utf8');
  const matches = [...source.matchAll(/  <header class="site-header">[\s\S]*?  <\/header>/g)];
  if (matches.length !== 1) throw new Error(`${file}: expected exactly one site header`);
  const result = source.replace(matches[0][0], () => renderHeader(language, page));
  if (result !== source) {
    changed = true;
    if (check) console.error(`${file}: generated header is out of date`);
    else fs.writeFileSync(filePath, result);
  }
}

if (check && changed) process.exitCode = 1;
