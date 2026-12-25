---
name: off
description: 在当前游戏项目里关闭 Claude Code Game Studios
disable-model-invocation: true
allowed-tools: Bash(python *)
---

在当前项目的根目录运行一次，不要自己删除任何文件：

`python "${CLAUDE_PLUGIN_ROOT}/toggle.py" off`

用中文转述结果，并告诉用户：新开一个会话后就不再占用 token；设计文档和设置都还在，输入 `/game-studios:on` 可以恢复。
