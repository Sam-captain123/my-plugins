"""python test_toggle.py：在临时文件夹里检查开关，不碰真实项目。"""
import tempfile
from pathlib import Path

import toggle


def snap(root):
    return {p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob("*") if p.is_file()}


def refused(fn, root):
    before = snap(root)
    try:
        fn(root)
    except (SystemExit, OSError):
        assert snap(root) == before, "拒绝或失败后项目被改动了"
        return
    raise AssertionError("应该拒绝却执行了")


with tempfile.TemporaryDirectory() as t:
    game = Path(t, "game")
    for name, text in {"project.godot": "x", "docs/数值表.md": "我的", "docs/.gdignore": "", ".claude/settings.local.json": "{}"}.items():
        (game / name).parent.mkdir(parents=True, exist_ok=True)
        (game / name).write_text(text, encoding="utf-8")
    original = snap(game)
    toggle.turn_on(game)
    opened = snap(game)
    assert original.items() <= opened.items(), "原有文件被改动"
    template = snap(toggle.TEMPLATE)
    assert template.items() <= opened.items() and len(opened) == len(original.keys() | template.keys()), "文件不全或有多余"

    (game / "CLAUDE.md").write_text("改过", encoding="utf-8")
    toggle.turn_off(game)
    assert not any((game / n).exists() for n in toggle.LOADED), "关闭后仍会被加载"
    assert original.items() <= snap(game).items() and (game / "project.yaml").exists()
    toggle.turn_on(game)
    assert (game / "CLAUDE.md").read_text(encoding="utf-8") == "改过", "重新开启丢了用户的修改"

    toggle.turn_off(game)
    real, calls = Path.rename, []
    def flaky(self, target):
        calls.append(target)
        if len(calls) == 5:
            raise PermissionError("占用")
        return real(self, target)
    Path.rename = flaky
    refused(toggle.turn_on, game)
    Path.rename = real

    clash = Path(t, "clash"); clash.mkdir()
    (clash / "project.godot").write_text("x"); (clash / "CLAUDE.md").write_text("我的规则", encoding="utf-8")
    refused(toggle.turn_on, clash)
    other = Path(t, "other"); other.mkdir(); (other / "论文.txt").write_text("x")
    refused(toggle.turn_on, other)
print("通过")
