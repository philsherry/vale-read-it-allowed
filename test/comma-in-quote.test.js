const test = require('node:test');
const assert = require('node:assert/strict');
const { findings } = require('./vale');

const found = (markdown) => findings('CommaInQuote', markdown).map((f) => `${f.Line}:${f.Match.trim()}`);

const cases = [
	['flags a comma before the closing tag', 'She said <q>manage it,</q> and left.\n', ['1:,</q>']],
	['allows a comma after the closing tag', 'She said <q>manage it</q>, and left.\n', []],
	['allows a full stop inside', '<q>I can manage it.</q>\n', []],
	['flags a quotation over several lines', '<q>manage\nit,</q> she said.\n', ['2:,</q>']],
	['flags a comma with space after it', '<q>manage it, </q> she said.\n', ['1:, </q>']],
	['flags a comma inside emphasis', '<q>*manage it,*</q> and <q><em>it,</em></q>\n', ['1:,*</q>', '1:,</em></q>']],
	['reads tags in capitals', '<q>it,</Q>\n', ['1:,</Q>']],
	['skips HTML code', '<code><q>it,</q></code>\n\n<pre>\n<q>it,</q>\n</pre>\n', []],
	['skips code', 'Not `<q>it,</q>` this.\n\n```html\n<q>it,</q>\n```\n\n    <q>it,</q>\n', []],
	['skips comments and front matter', '---\nlede: "<q>it,</q>"\n---\n\n<!-- <q>it,</q> -->\n', []],
	['checks quoted blocks and headings', '## <q>It,</q> again\n\n> <q>It,</q> again.\n', ['1:,</q>', '3:,</q>']],
	['keeps the right line after accented text', 'Déjà vu, café.\n\nÀ côté, <q>déjà,</q> vu.\n', ['3:,</q>']],
	['reads a quotation that carries on over quoted lines', '> <q>it,\n> </q>\n', ['1:,\n> </q>']],
	['can be switched off', '<!-- vale ReadItAllowed.CommaInQuote = NO -->\n\n<q>it,</q>\n', []],
];

for (const [name, markdown, expected] of cases) {
	test(name, () => assert.deepEqual(found(markdown), expected));
}

test('says what to do', () => {
	const [finding] = findings('CommaInQuote', '<q>it,</q>\n');
	assert.equal(finding.Message, 'Put this comma after the closing </q> tag, so it stays outside the quotation marks.');
	assert.equal(finding.Severity, 'warning');
	assert.equal(finding.Link, 'https://github.com/philsherry/vale-read-it-allowed/blob/main/docs/comma-inside-q.md');
});
