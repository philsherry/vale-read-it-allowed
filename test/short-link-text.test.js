const test = require('node:test');
const assert = require('node:assert/strict');
const { findings } = require('./vale');

const found = (markdown) => findings('ShortLinkText', markdown).map((f) => `${f.Line}:${f.Match}`);

const cases = [
	['flags one word', 'Read [here](/a).\n', ['1:[here]']],
	['flags two and three words', '[ADHD chapter](/a) and [the ADHD chapter](/b)\n', ['1:[ADHD chapter]', '1:[the ADHD chapter]']],
	['allows four words', '[how ADHD affects work](/a)\n', []],
	['flags reference links', 'Read [this page][p].\n\n[p]: https://example.com\n', ['1:[this page]']],
	['counts code used as link text', 'See [`init`](/a).\n', ['1:[`init`]']],
	['does not count markup or a lone dash as words', '[**ADHD** - chapter](/a)\n', ['1:[**ADHD** - chapter]']],
	['allows footnote links', 'True.[note 3](#foot-3) [notes 10, 11](#foot-10)\n', []],
	['allows web and email addresses', '[example.com](https://example.com) [https://a.b/c](https://a.b/c) [github.com/me](https://github.com/me) [a@b.com](mailto:a@b.com)\n', []],
	['allows standards', '[WCAG 2.2](/a) [WCAG 2.4.4 Link Purpose](/b) [EN 301 549](/c) [BS 8878](/d) [ARIA 1.2](/e)\n', []],
	['allows images and image links', '![a cat](cat.png) [![build](b.svg)](/ci)\n', []],
	['allows brackets that are not links', 'Note[^1] this.\n\n- [x] done\n\n[sic] (as written)\n\n[^1]: A footnote.\n', []],
	['skips code and comments', 'Type `[here](/a)`.\n\n```md\n[here](/a)\n```\n\n<!-- [here](/a) -->\n', []],
	['skips front matter', '---\nsee: "[here](/a)"\n---\n\nText.\n', []],
	['checks quotations', '> Read [here](/a).\n', ['1:[here]']],
	['keeps the right line after accented text', 'Déjà vu, café.\n\nÀ côté, [ici](/a).\n', ['3:[ici]']],
	['can be switched off', '<!-- vale ReadItAllowed.ShortLinkText = NO -->\n\n[here](/a)\n', []],
];

for (const [name, markdown, expected] of cases) {
	test(name, () => assert.deepEqual(found(markdown), expected));
}

test('says what to do', () => {
	const [finding] = findings('ShortLinkText', '[here](/a)\n');
	assert.equal(finding.Message, '"here" says little on its own. Describe where the link goes.');
	assert.equal(finding.Severity, 'warning');
	assert.equal(finding.Link, 'https://github.com/philsherry/vale-read-it-allowed/blob/main/docs/short-link-text.md');
});
