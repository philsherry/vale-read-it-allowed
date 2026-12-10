# Accessibility

ReadItAllowed exists to help writing work for people who see it and for people whose screen reader reads it to them, so the style has to work for them too.

## The style itself

ReadItAllowed has no interface of its own. Findings appear in your terminal, your editor, or your CI log, and use the accessibility features of that tool.

- Every finding is text that says what to change.
- Every message ends with a full stop, so a screen reader pauses after it.
- Lists use the Oxford comma, which gives a screen reader a pause between the last two items.
- Nothing relies on colour alone.

**Tested:** the Heading echo finding with VoiceOver in VS Code.

**Not yet tested:** the other three rules' findings with VoiceOver, and any of the four with NVDA.

## The writing it checks

Every rule is a warning, a prompt to look again and not a verdict. To turn one off, see [Switch it off](README.md#switch-it-off).

For [commas and `<q>`](docs/comma-inside-q.md), VoiceOver in Safari and Edge Read Aloud read both placements the same in the sentences we tried. The reason for that rule is visual.

## Reporting a barrier

If something about the style or these docs is hard to use, open an issue and say what got in the way. You do not need to know how to fix it.
