# Short link text

`ReadItAllowed.ShortLinkText` flags a link whose text is three words or fewer.

## What it looks like

```markdown
Read about this in the [ADHD chapter](/book/adhd).
```

## Why it matters

Screen readers can list every link on a page, and people pick from that list without the sentences around it. "ADHD chapter" does not say what they will get. WCAG [2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) (level AA) lets the sentence around a link explain it. [2.4.9](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html) (level AAA) asks the link text to do it alone, and this rule helps you aim for that.

## How to fix it

Say where the link goes.

```markdown
Read about [how ADHD affects planning at work](/book/adhd).
```

## What it leaves alone

- Footnote links, such as "note 3".
- Web and email addresses.
- Standards, such as "WCAG 2.2" and "EN 301 549".
- Images, and links around images.
- HTML `<a>` tags. It reads Markdown links only.

It cannot know that a short name is enough, such as a product or a person. Counting words is a rough guide, so read each finding and decide.

[markdownlint's MD059](https://github.com/DavidAnson/markdownlint/blob/main/doc/md059.md) catches stock phrases such as "click here", and works well alongside this rule.

## When short is right

Switch the rule off around that part.

```markdown
<!-- vale ReadItAllowed.ShortLinkText = NO -->

Our partner is [Disability Rights UK](https://www.disabilityrightsuk.org).

<!-- vale ReadItAllowed.ShortLinkText = YES -->
```
