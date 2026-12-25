# Security policy

## Reporting a vulnerability

Please report security problems privately. Do not open a public issue.

Use [Report a vulnerability](https://github.com/ndragun92/gamedev-craft/security/advisories/new) on the repository's Security tab. Only the maintainer can see the report.

Include:

- the affected file, page or command;
- what an attacker could do and who would be affected;
- the steps to reproduce it, with harmless example data; and
- any fix you suggest.

This is a volunteer project. I will reply as soon as I can, keep you informed while I work on a fix and credit you in the advisory unless you prefer otherwise.

## Scope

In scope:

- skill text under `skills/` that could lead an agent to run untrusted code, read or send credentials, or act outside the user's project;
- `tools/install.py`, for example writing outside the chosen project or overwriting files; and
- the website at https://ndragun92.github.io/gamedev-craft/.

Out of scope: problems in Codex, Claude Code or other clients that load the skills. Please report those to their vendors.

## Supported versions

Only the latest commit on `main` is supported. There are no separate releases.
