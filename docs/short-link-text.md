# Short link text

`ReadItAllowed.ShortLinkText` flags a link whose text:

- is one word, such as "here" or "more"
- is a stock phrase, such as "click here", "read more", or "find out more"
- has no words at all, such as an arrow or an emoji

## What it looks like

```markdown
To read about ADHD, [click here](/book/adhd).
```

## Why it matters

Screen readers can list every link on a page, and people pick from that list without the sentences around it. A list of "click here" and "more" tells them nothing. [WCAG 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) (level A) lets the sentence around a link explain it. [WCAG 2.4.9](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html) (level AAA) asks the link text to do it alone, and this rule helps you aim for that.

WCAG does not count words, so a one-word link does not fail by itself. Treat each finding as a question.

## How to fix it

Say where the link goes.

```markdown
Read about [how ADHD affects planning at work](/book/adhd).
```

## What it leaves alone

- Links to a heading on the same page, when the text is the heading, such as `[Licence](#licence)` in a contents list.
- Footnote links, such as "note 3".
- Web addresses, email addresses, and file names.
- Standards, such as "WCAG 2.2" and "EN 301 549".
- Images, and links around images.
- HTML `<a>` tags. It reads Markdown links only.

It cannot know that a short name is enough, such as a product or a person. It also lets two vague words through, such as "ADHD chapter", so read your links aloud as well.

[markdownlint's MD059](https://github.com/DavidAnson/markdownlint/blob/main/doc/md059.md) also catches some stock phrases, and works well alongside this rule.

## When short is right

Switch the rule off around that part.

```markdown
<!-- vale ReadItAllowed.ShortLinkText = NO -->

Our partner is [Disability Rights UK](https://www.disabilityrightsuk.org).

<!-- vale ReadItAllowed.ShortLinkText = YES -->
```
