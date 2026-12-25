# Contributing to GameDev Craft

Start with a player problem you can reproduce. Include a short example from a game you can discuss publicly and a counterexample where the advice would be harmful.

## Editing a skill

- Keep one workflow per folder under `skills/`. Use the same lower-case, hyphenated name in the folder and frontmatter. This collection uses only `name` and a double-quoted, single-line `description`. The latter should identify the requests that need the skill.
- Make the folder usable by itself. Keep instructions in one `SKILL.md` and use the project's conventions. Explain which decision changes between a prototype and an existing game.
- Give each specialist skill one `## Build it` section: the structure to build, labelled starting values and the deterministic cases to automate. Keep it general and name no game, character or tool it came from.
- Include a failure case, a practical check and what to report if the project cannot run. Label illustrative numbers. Avoid platform assumptions, prescriptive art styles and unverified claims.
- Preserve the original 60 check numbers. If you move a workflow, update the [lesson index](docs/lessons.md), [evaluation cases](docs/evaluations.md) and README links.
- Keep installed content text-only. Exclude credentials, environment-specific paths, executable hooks, untrusted instructions and material without permission to redistribute.

## Before submitting

Run `python -B -m unittest discover -s tests -v` from the repository root with Python 3.12 or later. Try the relevant [manual evaluation](docs/evaluations.md) in a disposable project. Describe what you tried, the result and anything left untested. Check how a nearby skill would handle the same request.

Contributions to skills, code and documentation use the [MIT license](LICENSE). Game imagery has [separate terms](assets/README.md).
