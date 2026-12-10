# Contributing

Thank you for helping. Please read the [code of conduct](CODE_OF_CONDUCT.md) and the [roadmap](../docs/ROADMAP.md) first, so your work fits the plan.

## Before you start

- Check the roadmap and open issues. If your idea is not there, open an issue before writing much code.
- Small fixes can go straight to a pull request.

## Setting up

You need [Vale](https://vale.sh/docs/install), `zip`, and Node.

```sh
node --test
```

## Trying your change

Add a `.vale.ini` file in a folder under `tmp/`, which Git ignores. Point `StylesPath` at the top of your copy of this repository, add `BasedOnStyles = ReadItAllowed` under `[*.md]`, and run `vale` on a Markdown file there.

## Rules for a pull request

- **Branch from `main`.** One change per pull request.
- **Every bug fix has a test** that fails without the fix.
- **Add a `CHANGELOG.md` entry** under **Unreleased**.
- **Pull requests are squash-merged.** The title becomes the commit message: `type: lowercase description`, 72 characters or fewer, no full stop. Types: `feat`, `fix`, `docs`, `test`, `build`, `ci`, `refactor`, `chore`.
- **Checks must pass.** CI runs the tests with a pinned version of Vale.
- Do not commit generated output or personal notes.

## Language and tone

Wording in the docs, messages, and tests matters. Describe people as they describe themselves, avoid assuming a reader's abilities, and see [ACCESSIBILITY.md](../ACCESSIBILITY.md).

## Releasing

Releases are cut by the maintainer. Change `version` in `package.json` and move the `[Unreleased]` entries in `CHANGELOG.md` under a new `## [x.y.z] - date` heading, in one pull request, and run `npm run release:check` first. When that merges to `main`, the Release workflow runs the tests, makes a signed tag, and creates the GitHub release with `ReadItAllowed.zip` attached and the changelog section as its notes.
