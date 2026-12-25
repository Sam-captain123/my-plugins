# Direct a game with Codex and Claude Code

Use [Game Director](../skills/gamedev-craft-director/SKILL.md) when a milestone needs several kinds of work and one person or agent must decide what fits together. If the next problem is unclear, begin with a [game audit](example-audit.md). For a single known issue, a [specialist](../skills/) may be enough.

## Choose a team

If you use both providers, try this division of work. The model choices are recommendations. Pick the latest version available to you in each family and adjust effort to the complexity and cost of the task.

| Role | Suggested model and effort | Responsibility |
| --- | --- | --- |
| Game director | Latest Claude Opus at **high**, or latest Claude Fable at **medium** or **high** | Own the player goal, set priorities, assign work, review changes and playtest the integrated result. |
| Visual lead, the team's eyes | Codex with **GPT-6.3 Astra** or a newer Astra at **high** | Inspect gameplay, create and implement visual assets, work in Blender, use image generation, adjust camera, lighting, animation, effects and UI. |
| Nonvisual specialists | Opus or Fable subagents where supported | Handle gameplay systems, audio behavior, input, tools, performance and regression tests. Give each a specific question and a way to verify it. |

Use medium effort for a bounded task with a clear test. Try high when a change crosses systems or the evidence conflicts. Model availability and effort controls vary by client. Check [OpenAI's Astra model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra) and [Anthropic's effort guide](https://platform.claude.com/docs/en/build-with-claude/effort). Blender, image generation, capture and game control each require a tool the selected agent can actually use. On one machine, queue GPU jobs such as renders and generation and run them one at a time; parallel GPU jobs run slower or crash.

## Set up the workflow

1. [Install the director skill](../README.md) for the client that will lead. Other skills are optional. If you also want to invoke the director in a second client, install it there too.
2. Select the director model and effort in your client. Agree on a time or usage limit, a target device, the allowed changes and a playable acceptance test.
3. **With a configured multi-agent host**, let the director assign approved tasks to the available workers. Check the actual model and tools assigned to each role. The director decides what to accept, what to send back and what to assign next.
4. **With separate clients**, open the same revision in both. Paste the visual brief into Codex and take the result back to Claude Code. Give each file one writer and serialize edits to shared scenes. Review diffs before combining work. Installing a Markdown skill by itself creates no connection between clients.
5. **With one agent**, work through the roles in sequence. Keep the original acceptance test visible for the final review. Report any checks that need another device or another person.

Share only material approved for the selected tools. Crop unrelated windows out of captures and use disposable saves. Stop when the agreed milestone or budget is reached.

## Start a session

Use the slash form in Claude Code and the dollar form in Codex. Both prompts work in either client after changing the prefix.

**Existing game**

```text
/gamedev-craft-director Direct one pass on our arena demo. Players miss
the warning before the floor collapses. Preserve damage and timing.
Use Codex for visuals and a Claude specialist for event tracing where
available. Review their work together. Stop after one tested correction
or 45 minutes. Keep a list of changes and checks still needed.
```

**New game**

```text
$gamedev-craft-director Plan a first playable for a two-player salvage
game. The pilot sees terrain and the navigator hears a signal. Prove
that both players have to communicate before we commission assets.
Give me the first two briefs, ownership and a playtest. Plan only.
```

## Hand off a task

Copy this brief once per owner. Keep the direct link to the build or evidence in the approved project workspace.

```text
Player goal and target device:
Build revision, scene and reproduction steps:
Owner, tools available and paths this owner may change:
What must stay the same:
Dependency or shared file to leave alone:
Pass condition and failure case:
Return changed paths, evidence, uncertainty and next decision by:
```

## Review a real gameplay moment

Consider the collapsing floor from the first prompt. The director picks one reproducible replay, saves a baseline and keeps the level scene under one owner's control.

| Owner | First assignment | Evidence to bring back |
| --- | --- | --- |
| Claude specialist | Trace when the warning starts, when input closes and when damage applies. Leave art untouched. | A short event trace for a successful escape and a failed one. |
| Codex visual lead | Inspect the same replay at normal camera distance. Find the first frame where a player can distinguish the unsafe tile, including during effects. | Matched frames, a short clip and the smallest visual correction worth trying. |
| Director | Align the frame sequence with the trace. Decide which constraint failed before assigning a change. | A decision tied to the player's remaining opportunity to act. |

Suppose the event fires on time but the tile outline disappears under sparks. Give Codex ownership of the outline and effects. If a replacement mesh is needed, check its scale, pivot, normals and materials in Blender, then inspect the imported asset in motion. If a generated texture is needed, verify the team's rights to use the inputs and review seams, contrast and memory cost in the game.

If the event itself fires late, assign the event order to the gameplay specialist first. Recheck the visuals after timing is stable. A new texture cannot recover a missed input window.

The director compares the same replay before and after, checks another camera angle and verifies that the original damage rules still hold. Try the encounter with a player who has never seen it. Record what they did before explaining the intended cue. If only a render is available, mark in-game readability and timing unverified.

Finish with a short decision. State what was accepted, what failed, what was untested, and who owns the next task. A passing build alone cannot establish that the player noticed the warning.
