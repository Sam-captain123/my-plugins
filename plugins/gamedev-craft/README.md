# GameDev Craft

When a playtester says “something feels off,” GameDev Craft helps **Codex and Claude Code** pinpoint the problem, suggest a fix, and show you how to test it.

- **Plan a playable demo.** Pick the one interaction players should try first and cut what can wait.
- **Audit a build.** Look for the bugs and rough edges players will hit, with blockers first and a test for each proposed fix.
- **Tighten movement.** Trace a missed jump from the button press to the frame the character leaves the ground.
- **Make combat readable.** Check whether players can see and hear an attack in time to dodge.
- **Track down stutters.** Find out why a spell freezes the screen the first time you cast it.
- **Coordinate a team of agents.** Split a milestone into tasks and review the combined build.

Each of the **20 Agent Skills** is a standalone Markdown file. For a manual review, use the [60 playtest questions](docs/lessons.md) drawn from building Lullwood and Kringle.

[Start with an audit](#start-with-a-game-audit) · [Install skills](#installation) · [Browse the catalog](#skill-catalog) · [Try a prompt](#try-a-prompt) · [Website](https://ndragun92.github.io/gamedev-craft/)

| [Lullwood](https://opengame.io/g/qweehe53jc) | [Kringle: The Last Watch](https://opengame.io/@ndragun/kringle-the-last-watch) |
| --- | --- |
| ![Ilo rides a luminous carp across a forest pool beside a waterfall.](assets/lullwood-carp.jpg) | ![Five labeled loot tiers in the snow, with distinct shapes and violet glows.](assets/kringle-loot.jpg) |
| **Movement.** A rider can jitter even when the platform looks smooth. Check whether both are drawn at the same instant. | **Loot.** Can a player distinguish five tiers when gold already means something else? Compare silhouette, sound and light. |

[Interactive installer guide](https://ndragun92.github.io/gamedev-craft/#install) · [Game director workflow](docs/game-director.md) · [Contribute](CONTRIBUTING.md)

## Start with a game audit

Starting a new game? Write its concept first with [gamedev-craft-concept](skills/gamedev-craft-concept/SKILL.md), then scope a demo with [gamedev-craft-vertical-slice](skills/gamedev-craft-vertical-slice/SKILL.md).

Install [gamedev-craft-audit](skills/gamedev-craft-audit/SKILL.md) if you want to know what to work on next. The audit works independently of the director, the concept skill and 17 specialist skills.

**Codex**

```text
$gamedev-craft-audit Review the current game against a AAA quality
bar for its genre. Our next milestone is a public demo. Tell me
what works, what's missing and what to fix first. Give me a test
for each recommendation. Review only.
```

**Claude Code**

```text
/gamedev-craft-audit Review the game for a public demo. Prioritize
the gaps between this build and a polished release. Separate what
you tested from what you inferred. Leave the project unchanged.
```

The audit follows a player's journey through the build, reads any available code for faults such as state that survives a retry, lists blockers ahead of improvements and ends with a concrete next task. It can also review a design, code or footage when the game cannot run. Running the game gives stronger evidence than reading it. See a [sample report](docs/example-audit.md) for the evidence and level of detail to expect.

## Direct a team

Use [gamedev-craft-director](skills/gamedev-craft-director/SKILL.md) to coordinate a playable milestone. If you have both clients, try Claude Opus at high effort or Fable at medium or high as director. Use Codex with GPT-6.3 Astra or a newer Astra at high effort for visual work, including Blender, image generation and in-game review. The director assigns nonvisual tasks to Opus or Fable specialists, checks the combined build and decides what comes next.

[Follow the guide](docs/game-director.md) for copyable briefs and a worked example. Separate clients can exchange briefs manually. A single agent can do the passes in sequence.

## Try a prompt

After [installing](#installation) a skill, open your game project in a fresh session. Give the agent a goal, a constraint and a way to tell whether the result works.

**New game · Codex**

```text
$gamedev-craft-vertical-slice We have one weekend to pitch a co-op mystery.
One player hears a recording. The other has a map. We have paper
cards and a phone. Design a demo and a test for whether both players
contribute. Keep this to a plan.
```

**Existing game · Claude Code**

```text
/gamedev-craft-movement Riders jitter on the ferry at 144 Hz. Physics runs at
60 Hz and saved replays must stay identical. Trace the platform,
rider and camera. Make the smallest fix and show how you checked it.
```

Either skill works with either client. Use `$gamedev-craft-movement` in Codex or `/gamedev-craft-vertical-slice` in Claude Code. The engine, rendering style and target devices come from your project. If the agent cannot run your game, ask for a reproducible test plan.

## Installation

Download or clone this repository. Open the skill you want to use and review its instructions. Copy its entire folder from [skills/](skills/) to the appropriate location in **your game project**. No installer is required.

| Client | Example destination relative to your game | Invoke |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/gamedev-craft-audit/SKILL.md` | `$gamedev-craft-audit` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/gamedev-craft-audit/SKILL.md` | `/gamedev-craft-audit` |

Type the prefix `$gamedev-craft-` in Codex or `/gamedev-craft-` in Claude Code to look for installed skills.

For personal use across projects, the corresponding locations are `~/.agents/skills/` and `~/.claude/skills/`. The skills follow the [Agent Skills specification](https://agentskills.io/specification). Each folder is independent. Choose only the ones you need.

### Optional local installer

Run these commands from the **GameDev Craft** directory with Python 3.12 or later. Replace `../my-game` with an existing game directory. On Windows, `py -3.12` can stand in for `python`.

```sh
python tools/install.py --agent codex --project "../my-game" --dry-run gamedev-craft-audit
python tools/install.py --agent codex --project "../my-game" gamedev-craft-audit
python tools/install.py --agent claude --project "../my-game" gamedev-craft-audit
```

Pass several folder names separated by spaces or use `all` as the only selection. The [installer](tools/install.py) uses the standard library, makes no network requests and copies only skill Markdown. It checks all destinations before writing and refuses existing skill folders. If a write fails partway through, check the paths already printed.

To update, compare your installed copy with the new file and preserve any local edits before replacing it. To uninstall, remove only the skill folder you added. Start a fresh session at the project root. If a command is missing, check for an extra nested `skills/` directory and confirm the client supports project skills.

## Skill catalog

For a whole-game review, use [gamedev-craft-audit](skills/gamedev-craft-audit/SKILL.md). To coordinate a milestone, use [Game Director](docs/game-director.md). For a specific issue, pick a specialist below. Each specialist also has a **Build it** section with structures and starting values taken from released games, for when you are adding the feature rather than fixing it.

### Start and finish a session

| Skill | When to use it |
| --- | --- |
| [gamedev-craft-concept](skills/gamedev-craft-concept/SKILL.md) | Write the concept and design bible first: pillars, loop, story, world, look and concept art the owner picks. |
| [gamedev-craft-vertical-slice](skills/gamedev-craft-vertical-slice/SKILL.md) | Decide what a prototype must prove, what to cut and why a player might return. |
| [gamedev-craft-loading](skills/gamedev-craft-loading/SKILL.md) | Budget startup, or find the work behind a black screen or a stalled progress bar. |
| [gamedev-craft-onboarding](skills/gamedev-craft-onboarding/SKILL.md) | Teach a decision, recognize repeated failure and retire a stale hint. |
| [gamedev-craft-recovery](skills/gamedev-craft-recovery/SKILL.md) | Shorten retries and make pausing, saves, skips, checkpoints and scripted waits reliable. |

### Build the playable world

| Skill | When to use it |
| --- | --- |
| [gamedev-craft-controls](skills/gamedev-craft-controls/SKILL.md) | Build input buffering and bindings, or trace missed inputs, focus changes and shortcut conflicts. |
| [gamedev-craft-movement](skills/gamedev-craft-movement/SKILL.md) | Build a controller and camera, or reconcile visible surfaces, collision, slopes and moving platforms. |
| [gamedev-craft-level-design](skills/gamedev-craft-level-design/SKILL.md) | Lay out readable routes, diagnose wrong turns and check authored and generated routes. |
| [gamedev-craft-encounters](skills/gamedev-craft-encounters/SKILL.md) | Measure openings, enemy pressure, attack warnings and forced waiting. |
| [gamedev-craft-loot](skills/gamedev-craft-loot/SKILL.md) | Simulate useful drops, droughts and duplicates across play styles. |
| [gamedev-craft-coop](skills/gamedev-craft-coop/SKILL.md) | Resolve reconnects, seat ownership and reward delivery. |

### Make the action readable

| Skill | When to use it |
| --- | --- |
| [gamedev-craft-audio](skills/gamedev-craft-audio/SKILL.md) | Compare mixes, align signals and keep credits accurate. |
| [gamedev-craft-character-animation](skills/gamedev-craft-character-animation/SKILL.md) | Match gait, contact and sound, or simplify an unreadable pose. |
| [gamedev-craft-feedback](skills/gamedev-craft-feedback/SKILL.md) | Tune hit feedback, resource alarms and reduced-motion alternatives. |
| [gamedev-craft-visual-readability](skills/gamedev-craft-visual-readability/SKILL.md) | Compare lighting, HUD treatments and effects at play scale. |

### Measure and ship

| Skill | When to use it |
| --- | --- |
| [gamedev-craft-frame-pacing](skills/gamedev-craft-frame-pacing/SKILL.md) | Build adaptive quality and warm-up, or investigate long frames and first-use stalls. |
| [gamedev-craft-playtesting](skills/gamedev-craft-playtesting/SKILL.md) | Build debug tools and jump-to-state starts, reproduce feedback and interpret drop-off. |
| [gamedev-craft-shipping](skills/gamedev-craft-shipping/SKILL.md) | Define ownership, review a release and write player-facing notes. |

## Worked example

![Three versions of the same Kringle attack compare plain floating numbers, contrasting labels and a compact stack.](assets/kringle-damage.jpg)

**Which damage label can a player read during a fight?** In these Kringle development captures, the room, attack and camera stay the same. Only the treatment of the numbers changes.

Use [gamedev-craft-visual-readability](skills/gamedev-craft-visual-readability/SKILL.md) to compare the alternatives at the smallest supported window. Ask a tester what the largest hit was and which target took it. Repeat with multiple simultaneous hits. If the labels remain readable but the player misses the moment of impact, investigate [gamedev-craft-feedback](skills/gamedev-craft-feedback/SKILL.md) next.

## Testing and license

See the [behavioral evaluations](docs/evaluations.md) for a request and review criteria for every skill. Run `python -B -m unittest discover -s tests -v` for offline packaging and installer checks.

Skills, code and written documentation are available under the [MIT license](LICENSE). Game screenshots have [separate terms](assets/README.md).
