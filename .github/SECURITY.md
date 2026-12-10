# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Use GitHub's private vulnerability reporting: go to the **Security** tab of this repository and choose **Report a vulnerability**. Only the maintainer can see the report.

You can expect an acknowledgement within 7 days. This is a one-person project, so there is no fixed fix time, but a confirmed vulnerability takes priority over everything else on the [roadmap](../docs/ROADMAP.md).

## Supported versions

Only the latest release is supported. Fixes are released as a new version, not backported.

## What counts

ReadItAllowed is a set of Vale rules. Its scripts import only Vale's text functions, work on the text Vale gives them, and make no network requests. Reports about a rule doing more than that, or about the release zip or the workflows, are in scope. Report a problem in Vale itself to [the Vale project](https://github.com/vale-cli/vale).
