# Comma inside `<q>`

`ReadItAllowed.CommaInQuote` flags a comma just before a closing `</q>` tag.

## What it looks like

```html
She was told to <q>manage it,</q> and then refused help.
```

## Why it matters

The browser adds the quotation marks around `<q>`, so a comma inside the tag lands inside the closing mark. Your sentence's punctuation then looks like part of the other person's words.

## How to fix it

Move the comma after the tag.

```html
She was told to <q>manage it</q>, and then refused help.
```

## Why use `<q>` at all

It tells browsers and other software that these words are a quotation, not only words between two marks. The browser adds the marks for you, picks the right ones for a quotation inside another, and your styles can find every quotation.

## What it does not check

Full stops inside `<q>`, which are right when someone's words end the sentence. It also skips code, comments, and front matter.
