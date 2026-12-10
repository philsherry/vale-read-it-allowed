const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

// --no-global keeps your own Vale settings out of the result.
function findings(markdown) {
	const out = execFileSync(
		'vale',
		['--no-global', '--no-exit', `--config=${path.join(__dirname, '.vale.ini')}`, '--output=JSON', '--ext=.md'],
		{ input: markdown, encoding: 'utf8' },
	);
	return Object.values(JSON.parse(out)).flat();
}

const lines = (markdown) => findings(markdown).map((f) => f.Line);

const cases = [
	['flags a sentence that repeats three heading words', '## Food-based perks work\n\nFood-based perks work in the same way.\n', [3]],
	['allows two repeated words', '## Leave design today\n\nLeave design carries the same logic.\n', []],
	['allows the words in another order', '## Perks that work well\n\nWork well, those perks.\n', []],
	['skips headings shorter than three words', '## Leave design\n\nLeave design carries the same logic.\n', []],
	['reads a sentence wrapped over several lines', '## The whiteboard interview\n\nPeople often say that the\nwhiteboard interview is a format.\n', [3]],
	['joins a phrase split across two lines', '## The whiteboard interview\n\nThe whiteboard\ninterview is a format.\n', [3]],
	['reads the first sentence only', '## The whiteboard interview\n\nIt is a format. The whiteboard interview is odd.\n', []],
	['does not cut a sentence at "e.g."', '## The whiteboard interview\n\nSome formats, e.g. the whiteboard interview, are odd.\n', [3]],
	['ignores case, punctuation, and emphasis', '## Manual of Me\n\n_manual_, of **ME**: a simple tool.\n', [3]],
	['reads link text', '## Manual of Me\n\n[Manual of Me](https://example.com/page.html) is a tool.\n', [3]],
	['reads reference link text', '## Manual of Me\n\n[Manual of Me][mom] is a tool.\n\n[mom]: https://example.com\n', [3]],
	['reads inline code', '## Run the tests\n\nRun `the` tests before you push.\n', [3]],
	['does not count a lone dash as a word', '## Perks - food work\n\nPerks food work in the same way.\n', [3]],
	['treats curly and straight apostrophes alike', "## Don't do that\n\nDon’t do that again.\n", [3]],
	['reads closing hashes as punctuation', '## Run the tests ##\n\nRun the tests before you push.\n', [3]],
	['skips a list', '## Rules for items\n\n- Rules for items do not count.\n', []],
	['skips a numbered list', '## Rules for items\n\n1. Rules for items do not count.\n', []],
	['skips a table', '## Rules for items\n\n| Rules for items |\n| --- |\n', []],
	['skips a quotation', '## Rules for items\n\n> Rules for items do not count.\n', []],
	['skips a line of HTML', '## Rules for items\n\n<p>Rules for items</p>\n', []],
	['skips front matter', '---\n## Rules for items\nRules for items: yes\n---\n\nText.\n', []],
	['skips a heading inside a code fence', '```md\n## Code in the way\n\nCode in the way.\n```\n', []],
	['keeps a backtick fence open past ~~~', '```md\n~~~\n## Code in the way\n\nCode in the way.\n```\n', []],
	['checks the paragraph after a code block', '## Code in the way\n\n```sh\necho hi\n```\n\nCode in the way of the paragraph.\n', [7]],
	['checks past a comment', '## Code in the way\n\n<!-- a note -->\n\nCode in the way again.\n', [5]],
	['checks past a comment over several lines', '## Code in the way\n\n<!--\nCode in the way\n-->\nCode in the way again.\n', [6]],
	['can be switched off', '<!-- vale ReadItAllowed.HeadingEcho = NO -->\n\n## Code in the way\n\nCode in the way again.\n\n<!-- vale ReadItAllowed.HeadingEcho = YES -->\n', []],
	['keeps the right line after accented text', '# Après le déjeuner, café crème\n\nÀ côté, déjà vu. Ça va très bien.\n\n## Code in the way\n\nCode in the way again.\n', [7]],
	['reads Windows line endings', '## Code in the way\r\n\r\nCode in the way again.\r\n', [3]],
	['reads a hyphenated word as the words you hear', '## Text-to-speech\n\nText-to-speech is useful.\n', [3]],
	['matches across a hyphenated word', '## The roll-in shower with a lip\n\nA roll-in shower is easy.\n', [3]],
	['splits words at an em dash', '## Run the tests\n\nRun the tests—all of them.\n', [3]],
	['splits words at a slash', '## Run the tests\n\nRun the tests/checks first.\n', [3]],
	['splits words at an ellipsis', '## Run the tests\n\nRun the tests…and wait.\n', [3]],
	['splits words at a line break tag', '## Run the tests\n\nRun the tests<br>and wait.\n', [3]],
	['ignores a footnote marker', '## Run the tests\n\nRun the tests[^1] first.\n', [3]],
	['reads a non-breaking space entity as a space', '## Run the tests\n\nRun the&nbsp;tests first.\n', [3]],
	['reads a non-breaking space as a space', '## Run the tests\n\nRun the tests first.\n', [3]],
	['checks a paragraph that starts with inline HTML', '## Nothing about us without us\n\n<q>Nothing about us without us</q> is a principle.\n', [3]],
	['checks past an empty HTML anchor', '## Run the tests\n\n<a id="run"></a>\n\nRun the tests first.\n', [5]],
	['skips an indented code block', '## Run the tests\n\n    run the tests --all\n', []],
	['skips a heading in an indented code block', 'Text.\n\n    ## Code in the way\n\n    Code in the way again.\n', []],
	['does not end a sentence inside inline code', '## Run the tests\n\nType `a. b` and run the tests.\n', [3]],
	['does not end a sentence inside a link title', '## Run the tests\n\nSee [the guide](x.md "A. B") and run the tests.\n', [3]],
	['does not close a fence with a language name', '```\ncode\n```js\n## Code in the way\n\nCode in the way again.\n```\n', []],
	['skips front matter after a byte order mark', '﻿---\n## Run the tests now\nrun the tests now: yes\n---\n\nText.\n', []],
	['tracks a comment opened on a heading line', '## Code in the way <!-- note\nstill a comment -->\n\nCode in the way again.\n', [4]],
	['keeps reading after "<!--" in inline code', 'Type `<!--` to start.\n\n## Code in the way\n\nCode in the way again.\n', [5]],
	['skips a heading inside a tilde fence', '~~~md\n## Code in the way\n\nCode in the way.\n~~~\n', []],
];

for (const [name, markdown, expected] of cases) {
	test(name, () => assert.deepEqual(lines(markdown), expected));
}

test('warns, and says what to do', () => {
	const [finding] = findings('## Code in the way\n\nCode in the way again.\n');
	assert.equal(finding.Check, 'ReadItAllowed.HeadingEcho');
	assert.equal(finding.Severity, 'warning');
	assert.equal(finding.Message, 'This sentence repeats the heading, so a screen reader says the words twice. Start the sentence another way.');
	assert.equal(finding.Link, 'https://github.com/philsherry/vale-read-it-allowed/blob/main/docs/heading-echo.md');
});
