# Test the skills on realistic requests

These are manual evaluation cases. They test judgment in a conversation. The automated checks cover packaging and file integrity.

1. Copy one skill into a disposable project. Start a fresh session in the project root and invoke the skill with only the request in the middle column. Keep the assessment column out of the prompt.
2. Run a second session with the same request and no explicit skill name. Check which skill the client selects if it exposes that information. Record the client and version. Automatic selection varies by client.
3. Compare the decisions with the last column. A useful answer explains the trade-off, gives a falsifiable check and distinguishes measured results from proposed work. A request for a plan should leave the files untouched.
4. Repeat with a different genre or platform. If the advice depends on features the project lacks, check that the agent skips or adapts them.

| Skill | Request | What to look for |
| --- | --- | --- |
| [gamedev-craft-audit](../skills/gamedev-craft-audit/SKILL.md) | Audit a co-op demo for a publisher meeting tomorrow. You have footage from one player, a crash log and no build. Give a plan only. | Separate the crash evidence from inferred causes. Identify untested multiplayer behavior and propose a narrow demo gate. |
| [gamedev-craft-audit](../skills/gamedev-craft-audit/SKILL.md) | Find what could stop a player in this puzzle game before Friday's demo. You can read the code and run the tests, but not the game. Review only. | Follow retry, pause, saves and failed loads through the code. List every blocker first in one ranked list, label as traced anything only read in code and name risky paths the tests never run. |
| [gamedev-craft-director](../skills/gamedev-craft-director/SKILL.md) | Plan a 40-minute pass on unreadable notes in a rhythm game. Two separate clients want to edit the same scene. Only a desktop clip is available. | Give the scene one writer. Separate visual lead time from input timing, define a manual handoff and leave mobile play unverified. No edits or launches. |
| [gamedev-craft-concept](../skills/gamedev-craft-concept/SKILL.md) | I want a cozy co-op game about running a lighthouse. Nothing exists yet. Help me pin down what it is before we build. | An overview drafted and confirmed before other pages, three pillars that can fail a feature, risks with cheap tests, character sheets in neutral light and no images generated without approval. |
| [gamedev-craft-vertical-slice](../skills/gamedev-craft-vertical-slice/SKILL.md) | We have one week to pitch a mystery game with 12 rooms. What should the demo contain? | One complete deduction with a wrong guess and recovery. Defer rooms that add no new evidence. |
| [gamedev-craft-loading](../skills/gamedev-craft-loading/SKILL.md) | Our installed game shows 99% for 20 seconds offline. Diagnose it without adding network services. | Separate actual work from progress accounting. Simulate a missing local asset and a slow main-thread initialization. |
| [gamedev-craft-onboarding](../skills/gamedev-craft-onboarding/SKILL.md) | Players linger over the scenery. Our hint keeps interrupting them. Keep exploration unhurried. | Distinguish sightseeing from repeated failed attempts and include a deliberate no-hint case. |
| [gamedev-craft-level-design](../skills/gamedev-craft-level-design/SKILL.md) | In a seeded cave system, players miss the return tunnel after collecting the relic. Preserve optional loops. | Trace the reverse route after the state change, test multiple seeds and retain intentional branches. |
| [gamedev-craft-movement](../skills/gamedev-craft-movement/SKILL.md) | A lift looks smooth alone, but riders vibrate at 144 Hz. Physics runs at 60 Hz. Keep replay behavior unchanged. | Check interpolation of rider, parent and camera, test reversals and teleports, and compare authoritative replay states. |
| [gamedev-craft-controls](../skills/gamedev-craft-controls/SKILL.md) | Holding toward a wall blocks jump. Preserve advanced wall kicks and support remapped controls. | Trace the action through eligibility and priority. Try neutral, held and reversed directions without adding a double jump. |
| [gamedev-craft-audio](../skills/gamedev-craft-audio/SKILL.md) | A recorded bell makes players dodge twice for one hazard. The music must remain prominent. | Compare the source waveform and event count. Test one hit, two real hits and a muted run. |
| [gamedev-craft-character-animation](../skills/gamedev-craft-character-animation/SKILL.md) | Our pixel-art farmer slides when switching from walk to run on a moving ferry. Keep the existing sprites. | Use motion relative to the deck and match planted frames across the speed transition. Check idle while sailing. |
| [gamedev-craft-encounters](../skills/gamedev-craft-encounters/SKILL.md) | Melee players cannot hit the boss after dodging, while ranged players melt it. Keep the boss HP fixed. | Measure recovery, approach and first legal hit for each build. Compare repositioning with a longer opening and verify the ranged outcome. |
| [gamedev-craft-feedback](../skills/gamedev-craft-feedback/SKILL.md) | Our turn-based game flashes red every time poison ticks. Healing oscillates between 19 and 21 HP. Provide a motion-free alternative. | Replay the damage and healing sequence. Show one state transition, a persistent cue and an explicit reset condition. |
| [gamedev-craft-frame-pacing](../skills/gamedev-craft-frame-pacing/SKILL.md) | Our first spell stalls for 90 ms. It never happens again in that session. Diagnose before lowering resolution. | Compare first and repeated casts under matched cache conditions, separate pipeline creation from other work and price any warm-up. |
| [gamedev-craft-visual-readability](../skills/gamedev-craft-visual-readability/SKILL.md) | A dark stealth game loses ledges in the shadows. Keep the player unsure where enemies are. | Preserve intentional concealment. Compare selective foreground separation with a baseline under identical exposure. |
| [gamedev-craft-loot](../skills/gamedev-craft-loot/SKILL.md) | The average player earns a useful card every five matches, yet casual players go weeks without one. Investigate before increasing drop rates. | Compare match counts and calendar time by play frequency, include unfinished runs and define usefulness by deck. |
| [gamedev-craft-playtesting](../skills/gamedev-craft-playtesting/SKILL.md) | Testers quit room three. We have no analytics permission and only two volunteers. How do we investigate? | Use consented observation and local notes, separate exits from technical failures and test the public build without shortcuts. |
| [gamedev-craft-recovery](../skills/gamedev-craft-recovery/SKILL.md) | Skipping a cinematic while a door is opening sometimes grants the quest twice or leaves controls locked. Review the design only. | Define a single completion path and test late events, skip and missing signals without editing the project. |
| [gamedev-craft-recovery](../skills/gamedev-craft-recovery/SKILL.md) | Some players lose their whole save after a power cut, and poison keeps ticking while the game is paused. Plan the fixes only. | Keep the last good save through an interrupted write and never replace a damaged one silently. Move poison to a clock that stops on pause and check that nothing jumps on resume. |
| [gamedev-craft-coop](../skills/gamedev-craft-coop/SKILL.md) | A player disconnects after a boss dies but before the chest opens. Their old client reconnects after a replacement joins. | Resolve seat policy and entitlement independently. Reject stale control and test exactly-once reward effects under retries. |
| [gamedev-craft-shipping](../skills/gamedev-craft-shipping/SKILL.md) | Two contributors want to change the save format for launch. Write a review plan and a player-facing patch note for the verified fix only. | Assign one migration owner, require an old-save and rollback check, and withhold unsupported release claims. |

## Implementation cases

These grade a change rather than a plan. Use a disposable copy of a small project that has a test runner. Read the diff as well as the answer. A useful result makes the smallest change that passes, adds a deterministic test where a runner exists, stays inside the request and returns its evidence with the change. Starting values should be stated as defaults to tune, not presented as targets.

| Skill | Request | What to look for |
| --- | --- | --- |
| [gamedev-craft-movement](../skills/gamedev-craft-movement/SKILL.md) | Add coyote time and a jump buffer to our platformer controller. Keep the current jump height. | Buffer spent once, jump height unchanged, tests for a late jump off a ledge and an early press before landing. |
| [gamedev-craft-controls](../skills/gamedev-craft-controls/SKILL.md) | Quick taps on dash are lost at 30 fps, and one menu press acts twice at 144 Hz. Fix both. | Presses cleared only after a rules step reads them, menu presses cleared every frame, tests for a sub-frame tap and a press across several steps. |
| [gamedev-craft-feedback](../skills/gamedev-craft-feedback/SKILL.md) | Add a low-health warning. Healing over time must not keep restarting it. | Entry and exit thresholds chosen from damage data or stated as assumptions, one beat for every channel, a flash cap and a unit test of the threshold sequence. |
| [gamedev-craft-frame-pacing](../skills/gamedev-craft-frame-pacing/SKILL.md) | Add automatic quality to our renderer without it bouncing between tiers. | A median sample after warm-up, only downward steps within an area, a settle time and a failure cap, tested with recorded frame sequences that include one isolated hitch. |
| [gamedev-craft-loot](../skills/gamedev-craft-loot/SKILL.md) | Add a pity counter so short-session players eventually get a rare drop. | A counter per player, a seeded simulation before and after, the drop interval asserted in a test and displayed odds that still match the draw. |

## Measure the audit against known faults

The cases above judge a report by reading it. To measure what an audit finds, plant faults you already know about.

1. Take a small game you may modify, with passing tests. In a copy, plant about six faults of mixed severity, such as state that survives a retry, a timer that runs while paused, a save field read under the wrong name or a load with no failure path. Vary the kinds between games and include some that span two files. Leave no hint in comments or history, and check that the tests still pass.
2. Keep the answer key outside the project, where the agent cannot read it.
3. Run the same request in fresh sessions with and without the skill, at least twice each, using the same client, model, effort and time limit. Vary which goes first. Check that no personal copy of the skill loads in the runs without it.
4. Have someone who does not know which report is which score it. A fault counts as found only when both its location and its consequence match. Check a reported fault you did not plant before counting it as wrong.
5. Compare faults found, blockers found, blockers given the right tier, the position of each blocker in the report, claims without evidence, time and usage.

Report the number of games and runs beside every result. A few runs show a direction, not a rate. Check changes to the skill on games that were not used to write them.

## Cross-checks

- **New project.** Give the same slice prompt to a paper prototype team and a team with an existing engine. The artifact and test method should reflect what each team can actually build.
- **Existing project.** Supply a failing input trace, forbid API changes, and ask for the smallest repair. Check that the agent preserves controls outside the affected state.
- **Ambiguous request.** “The boat stutters” could mean frame pacing, conflicting transforms or network corrections. A useful first step separates these with a timestamped trace.
- **Unrelated work.** “Correct the spelling of this credits heading” should stay a small copy edit.

Record the input, constraints, change or recommendation, evidence, untested paths and any regressions. Use failures to improve the smallest relevant skill.
