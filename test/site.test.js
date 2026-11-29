const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('site contains the heading and build placeholder', () => {
const html = fs.readFileSync('site/index.html','utf8');
assert.ok(html.includes('Learning CI/CD'));
assert.ok(html.includes('{{BUILD_MESSAGE}}'));
});
