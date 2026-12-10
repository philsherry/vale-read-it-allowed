# Roadmap

## Why this exists

Read your writing aloud, and you hear problems that your eyes skip. Many people only ever hear it, because a screen reader reads it to them. ReadItAllowed checks for some of those problems.

## What this is, and is not

It is a Vale style that holds only what other styles are missing. It is not a command line tool or an editor extension of its own.

## First release

- [x] Heading echo, negative contractions, short link text, and comma inside `<q>`.
- [x] Release 0.1.0.
- [ ] Test every finding with VoiceOver and NVDA.

## Next

- **Proposed:** let a project add its own phrases or exceptions to short link text.

## Not planned

- A command line tool or an editor extension of its own, because Vale already provides both.

## Versions

- Versions follow [semantic versioning](https://semver.org/).
- Below 1.0.0, a breaking change or a new feature is a new minor version, and a fix is a patch. A breaking change is marked **Breaking** in `CHANGELOG.md`, with what to do about it.
- 1.0.0 is a deliberate step, not an automatic one. We take it when the things people depend on (comment syntax, setting names, and command IDs) are settled, new features have had real use, and we are willing to keep them.
- From 1.0.0, a breaking change is a new major version, a new feature is a minor version, and a fix is a patch.
