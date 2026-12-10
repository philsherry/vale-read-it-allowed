# Negative contractions

`ReadItAllowed.NegativeContractions` flags words such as "don't", "isn't", and "can't".

## What it looks like

```markdown
You can't book a room without your staff number.
```

## Why it matters

[GOV.UK's style guide](https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style) says to avoid negative contractions, because many users find them harder to read, or misread them as the opposite of what they say.

## How to fix it

Write the words in full. The finding tells you which.

```markdown
You cannot book a room without your staff number.
```

Positive contractions, such as "it's" and "we're", are fine.

## What it does not check

It leaves other people's words alone: `<q>`, `<blockquote>`, and lines that start with `>`. It does not know that plain quotation marks hold a quotation, so use one of those, or switch the rule off.

It also skips code, comments, and front matter.

## When to keep one

Switch the rule off around that part.

```markdown
<!-- vale ReadItAllowed.NegativeContractions = NO -->

The campaign is called "Don't Wait".

<!-- vale ReadItAllowed.NegativeContractions = YES -->
```
