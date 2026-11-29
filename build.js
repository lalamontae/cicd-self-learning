const fs = require('node:fs');
const source = fs.readFileSync('site/index.html','utf8');
const result = source.replace('{{BUILD_MESSAGE}}’,’Built by my CI/CD pipeline.');
fs.mkdirSync('dist'
, { recursive: true });
fs.writeFileSync('dist/index.html'
, result);
console.log('Build complete: dist/index.html');
