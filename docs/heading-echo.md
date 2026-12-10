# Heading echo

`ReadItAllowed.HeadingEcho` flags the first sentence after a heading when that sentence repeats three or more of the heading's words in a row.

## What it looks like

```markdown
## Booking a meeting room

Booking a meeting room takes two minutes.
```

It counts words as you hear them, so "text-to-speech" is three words.

## Why it matters

A screen reader reads the heading, and then it reads the sentence. The listener hears the same words twice, one after the other, and has to wait for the part that is new.

People often move through a page from heading to heading, then read on from the one they want. An echo makes them hear the heading again before they get an answer. It slows down people who read with their eyes, too.

## How to fix it

The heading has already said what the section is about, so start with what is new.

```markdown
## Booking a meeting room

It takes two minutes. You need your staff number.
```

## What it does not check

- Headings shorter than three words.
- Headings underlined with `=` or `-`. It reads `#` headings only.
- Lists, tables, quotations, and lines of HTML.
- Anything after the first sentence.
- Words that mean the same, such as "booking" and "book".

It treats a full stop as the end of a sentence, apart from the ones in "e.g." and "i.e.". Another abbreviation, such as "etc.", can cut a sentence short.

## When the echo is right

Sometimes you need the words again, such as when you define the term in the heading. Switch the rule off around that part, and say why in a second comment so the next person knows.

```markdown
<!-- vale ReadItAllowed.HeadingEcho = NO -->
<!-- This sentence is the legal definition, so we quote the term in full. -->

## Reasonable adjustments at work

Reasonable adjustments at work are changes an employer must make.

<!-- vale ReadItAllowed.HeadingEcho = YES -->
```
