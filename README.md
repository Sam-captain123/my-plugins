# my-plugins

我收集的 Claude Code 插件，全部复制在 `plugins/` 里，不依赖原作者仓库。

## 小号使用

```
/plugin marketplace add <大号用户名>/my-plugins
/plugin install ponytail@my-plugins
/plugin install agent-skills@my-plugins
/plugin install rea@my-plugins
/plugin install godot-agent-skills@my-plugins
/plugin install gamedev-craft@my-plugins
/plugin install game-studios@my-plugins
/plugin install game-design-playbook@my-plugins
```

## 以后加新插件

1. 把插件整个文件夹（含 `.claude-plugin/plugin.json` 和 LICENSE）复制到 `plugins/<插件名>/`，删掉里面的 `.git`。
2. 在 `.claude-plugin/marketplace.json` 的 `plugins` 里加一项：`{ "name": "<插件名>", "source": "./plugins/<插件名>" }`。
3. `git add . && git commit -m "add <插件名>" && git push`。
4. 小号运行 `/plugin marketplace update my-plugins` 即可看到新插件。
