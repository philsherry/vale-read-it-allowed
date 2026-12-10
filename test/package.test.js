const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('Vale installs the zip and runs the rule from it', (t) => {
	execFileSync(path.join(root, 'scripts/package.sh'));
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'read-it-allowed-'));
	t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
	fs.writeFileSync(
		path.join(dir, '.vale.ini'),
		`StylesPath = styles\nMinAlertLevel = suggestion\nPackages = ${path.join(root, 'dist/ReadItAllowed.zip')}\n\n[*.md]\nBasedOnStyles = ReadItAllowed\n`,
	);
	fs.writeFileSync(path.join(dir, 'page.md'), '## Code in the way\n\nCode in the way again.\n\nWe don\'t <q>stop,</q> read [here](/a).\n');
	const vale = (...args) => execFileSync('vale', ['--no-global', ...args], { cwd: dir, encoding: 'utf8' });

	vale('sync');
	const found = JSON.parse(vale('--no-exit', '--output=JSON', 'page.md'));
	assert.deepEqual(found['page.md'].map((f) => f.Check).sort(), [
		'ReadItAllowed.CommaInQuote',
		'ReadItAllowed.HeadingEcho',
		'ReadItAllowed.NegativeContractions',
		'ReadItAllowed.ShortLinkText',
	]);
});
