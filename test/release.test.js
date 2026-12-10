const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('package.json and the changelog agree on the version', () => {
	const { version } = JSON.parse(read('package.json'));
	const heading = /^## \[(\d+\.\d+\.\d+)\]/m.exec(read('CHANGELOG.md'));
	// 0.0.0 means that nothing is released yet
	assert.equal(version, heading ? heading[1] : '0.0.0');
});
