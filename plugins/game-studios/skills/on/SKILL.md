---
name: on
description: 在当前游戏项目里开启 Claude Code Game Studios
disable-model-invocation: true
allowed-tools: Bash(python *)
---

在当前项目的根目录运行一次，不要自己改动或覆盖任何文件：

`python "${CLAUDE_PLUGIN_ROOT}/toggle.py" on`

用中文转述结果。如果它拒绝开启，说明原因，让用户决定怎么处理。
开启成功后告诉用户：在这个项目里新开一个会话才会生效；第一次用先输入 `/setup-engine`，已有的项目再输入 `/adopt`；不用时输入 `/game-studios:off`。
