const test = require('node:test');
const assert = require('node:assert/strict');
const { findings } = require('./vale');

const found = (markdown) => findings('NegativeContractions', markdown).map((f) => `${f.Line}:${f.Match}`);

const cases = [
	['flags a straight apostrophe', "We don't mind.\n", ["1:don't"]],
	['flags a curly apostrophe', 'We don’t mind.\n', ['1:don’t']],
	['flags headings and list items', "## It isn't hard\n\n- You can't miss it\n", ["1:isn't", "3:can't"]],
	['flags capitals', "DON'T PANIC.\n", ["1:DON'T"]],
	['allows positive contractions and possessives', "It's what we're after, and you'll see Sam's notes.\n", []],
	['skips a q quotation', "She said <q>we don't</q> twice.\n", []],
	['skips a q quotation over several lines', "She said <q>we\ndon't\nmind</q> twice.\n", []],
	['checks around a q quotation', "<q>We don't</q> isn't ours.\n", ["1:isn't"]],
	['skips a blockquote element', "<blockquote>\n<p>We don't.</p>\n</blockquote>\n", []],
	['skips a Markdown quotation', "> We don't.\n", []],
	['skips a quotation carried on without ">"', "> We said\nwe don't.\n\nWe can't.\n", ["4:can't"]],
	['skips code', "Type `don't` here.\n\n```\ndon't\n```\n\n~~~\ndon't\n~~~\n\n    don't\n", []],
	['checks prose indented under a list item', "- Item\n\n    We don't mind.\n", ["3:don't"]],
	['skips comments', "<!-- don't -->\n\n<!--\ndon't\n-->\n", []],
	['skips HTML code', "<pre>don't</pre>\n\n<code>don't</code>\n\n<pre>\ndon't\n</pre>\n", []],
	['checks prose after code that wraps', "Code `a\nb` don't `c`\n", ["2:don't"]],
	['checks a list that follows a quotation', "> quote\n- We don't\n", ["2:don't"]],
	['skips addresses outside brackets', "<https://example.com/don't> https://example.com/don't\n\n[p]: https://example.com/don't\n", []],
	['skips TOML front matter', "+++\ntitle = \"We don't\"\n+++\n\nText.\n", []],
	['skips front matter', "---\ntitle: don't\n---\n\nText.\n", []],
	['skips link addresses', "Read [the notes on this](https://example.com/don't).\n", []],
	['keeps the right line after accented text', "Déjà vu, café crème.\n\nÀ côté, we don't.\n", ["3:don't"]],
	['can be switched off', "<!-- vale ReadItAllowed.NegativeContractions = NO -->\n\nWe don't.\n", []],
];

for (const [name, markdown, expected] of cases) {
	test(name, () => assert.deepEqual(found(markdown), expected));
}

test('keeps capitals when the whole word has them', () => {
	assert.equal(findings('NegativeContractions', "DON'T PANIC.\n")[0].Message, `Write "DO NOT" instead of "DON'T".`);
});

test('gives the words in full', () => {
	const words = "Don't, can't, won't, shan't, isn’t, ain't.\n";
	assert.deepEqual(
		findings('NegativeContractions', words).map((f) => f.Message),
		[
			`Write "Do not" instead of "Don't".`,
			`Write "cannot" instead of "can't".`,
			`Write "will not" instead of "won't".`,
			`Write "shall not" instead of "shan't".`,
			`Write "is not" instead of "isn’t".`,
			`Write "is not" instead of "ain't".`,
		],
	);
	const [first] = findings('NegativeContractions', words);
	assert.equal(first.Severity, 'warning');
	assert.equal(first.Link, 'https://github.com/philsherry/vale-read-it-allowed/blob/main/docs/negative-contractions.md');
});
