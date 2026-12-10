const { execFileSync } = require('node:child_process');
const path = require('node:path');

// The findings of one rule. --no-global keeps your own Vale settings out of the result.
function findings(rule, markdown) {
	const out = execFileSync(
		'vale',
		['--no-global', '--no-exit', `--config=${path.join(__dirname, '.vale.ini')}`, `--filter=.Name == "ReadItAllowed.${rule}"`, '--output=JSON', '--ext=.md'],
		{ input: markdown, encoding: 'utf8' },
	);
	return Object.values(JSON.parse(out)).flat();
}

module.exports = { findings };
