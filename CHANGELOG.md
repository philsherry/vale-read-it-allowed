# Changelog

## [Unreleased]

### Fixed

- The CI example in the README now fails the job however many findings there are, and works in private repositories.

## [0.1.0] - 2026-12-10

### Added

- Heading echo: flags the first sentence after a heading when that sentence repeats three or more of the heading's words in a row.
- Negative contractions: flags words such as "don't" and "can't", and gives the words in full. It leaves quotations alone.
- Short link text: flags links of one word, stock phrases such as "click here", and links with no words at all. It leaves contents lists alone.
- Comma inside `<q>`: flags a comma just before a closing quotation tag.
