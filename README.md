# ReadItAllowed

![ReadItAllowed: check how your writing reads and sounds. A style for Vale. The words don't, read more, can't, and click here are each underlined with a squiggle.](media/social-preview.png)

A [Vale](https://vale.sh/) style that checks how your writing reads and sounds, to people who see it and to people whose screen reader reads it to them. Each finding says what to change and links to why it matters.

| Rule | What it flags |
| --- | --- |
| [Heading echo](docs/heading-echo.md) | A sentence that repeats the heading above it |
| [Negative contractions](docs/negative-contractions.md) | "don't", "isn't", "can't", and the like |
| [Short link text](docs/short-link-text.md) | A link that says "here" or "read more", or is only one word |
| [Comma inside `<q>`](docs/comma-inside-q.md) | A comma just before a closing `</q>` |

## Why "ReadItAllowed"?

Read your writing aloud, and you hear problems that your eyes skip. Many people only ever hear it, because a screen reader reads it to them. ReadItAllowed checks for those problems, such as a heading that the next sentence says all over again.

Some people don't think accessibility work is their responsibility, or they might think their use of a screen reader to check such work is a bit weird because they're non-disabled. But we're here to tell them that it's the right thing to do and it's more-than allowed.

The name is a pun on "read it aloud". Yes, the two sound identical when read aloud. We know. It is spelt R-e-a-d-I-t-A-l-l-o-w-e-d.

## Get started

1. [Install Vale](https://vale.sh/docs/install). On macOS, that is `brew install vale`.
2. Add a file called `.vale.ini` to the top of your project:

   ```ini
   StylesPath = .vale/styles
   MinAlertLevel = warning
   Packages = https://github.com/philsherry/vale-read-it-allowed/releases/latest/download/ReadItAllowed.zip

   [*.md]
   BasedOnStyles = ReadItAllowed
   ```

3. Download the style, then check your files:

   ```sh
   vale sync
   vale .
   ```

To see findings as you type, add [Vale's VS Code extension](https://marketplace.visualstudio.com/items?itemName=ChrisChinchilla.vale-vscode).

The findings are warnings. To make a rule fail a build, add a line like this under `[*.md]`:

```ini
ReadItAllowed.HeadingEcho = error
```

## If each finding shows twice

You probably have two VS Code extensions running Vale, perhaps without knowing it. The Problems panel names the source of each finding: `vale-ls` comes from [Vale's own extension](https://marketplace.visualstudio.com/items?itemName=ChrisChinchilla.vale-vscode), and `vale` comes from another one, such as [Linter](https://marketplace.visualstudio.com/items?itemName=fnando.linter), which runs Vale along with many other tools.

To keep Linter for everything else and switch off its Vale check, add this to your VS Code settings:

```json
"linter.linters": { "vale": { "enabled": false } }
```

## Run it in CI

This GitHub Actions workflow uses Vale's own action. Set the rules you care about to `error`, as above, so that their findings fail the job. By default the action counts only findings on lines that the pull request changes. To count every finding in a changed file, add `filter_mode: file`. Keep `fail_on_error: true`, because without it the action passes the job when there are ten or more findings.

```yaml
name: Writing

on: pull_request

permissions:
  contents: read
  pull-requests: read

jobs:
  vale:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1  # v7.0.1
      - uses: vale-cli/vale-action@518a9136acc6e6668ce7c00d367051e0941e87ff  # v3.0.0
        with:
          fail_on_error: true
          fail_level: error
```

## Switch it off

Use Vale's comments around the part you want a rule to skip, with the name of that rule:

```markdown
<!-- vale ReadItAllowed.HeadingEcho = NO -->

Your text.

<!-- vale ReadItAllowed.HeadingEcho = YES -->
```

## Colour

I used [Color Palette Pro](https://colorpalette.pro/), a neat tool, to explore colour. These links open the closest palettes it builds from each theme's main colour. They are near matches, not the exact colours.

- [Vale's green](https://colorpalette.pro/?color=oklch%2865.3%25+0.169+134%29&paletteType=tas&paletteStyle=circle&colorFormat=oklch&effects=0%2C0%2C0%2C0&mode=palette)
- [Plum & Parchment](https://colorpalette.pro/?color=oklch%2868.0%25+0.108+340%29&paletteType=tri&paletteStyle=circle&colorFormat=oklch&effects=0%2C0%2C0%2C0&mode=palette)

## Work on it

You need [Vale](https://vale.sh/docs/install), `zip`, and Node.

```sh
node --test
```

## Contributing and support

Read the [contributing guide](.github/CONTRIBUTING.md) and the [code of conduct](.github/CODE_OF_CONDUCT.md) before opening a pull request. For help, see [SUPPORT.md](.github/SUPPORT.md). For accessibility, see [ACCESSIBILITY.md](ACCESSIBILITY.md). What is planned is in the [roadmap](docs/ROADMAP.md).

## Licence

[MIT](LICENSE).
