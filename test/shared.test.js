const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Vale scripts cannot share code, so each rule carries a copy of the same block.
test('the copies of the shared block match', () => {
	const [first, ...rest] = ['NegativeContractions', 'ShortLinkText', 'CommaInQuote'].map((rule) => {
		const yml = fs.readFileSync(path.join(__dirname, '..', 'ReadItAllowed', `${rule}.yml`), 'utf8');
		return yml.match(/\/\/ Shared: begin\n[\s\S]*?\/\/ Shared: end\n/)[0];
	});
	for (const copy of rest) {
		assert.equal(copy, first);
	}
});
