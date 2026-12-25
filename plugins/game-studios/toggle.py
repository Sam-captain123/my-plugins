"""在一个游戏项目里开启或关闭 Claude Code Game Studios。用法：python toggle.py on|off [项目文件夹]"""
import shutil
import sys
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parent / "template"
STASH = ".game-studios-off"
# 会被 Claude 自动加载的部分：关闭时整体挪进 STASH，用户改过的内容也跟着保留
LOADED = [f".claude/{n}" for n in ("agents", "docs", "engines", "genres", "hooks", "rules", "scripts", "skills",
                                   "settings.json", "statusline.sh")] + ["CLAUDE.md", "docs/CLAUDE.md", "design/CLAUDE.md"]


def move_all(src, dst):
    """把 LOADED 从 src 挪到 dst；中途失败就全部挪回去。"""
    done = []
    try:
        for name in LOADED:
            if (src / name).exists():
                (dst / name).parent.mkdir(parents=True, exist_ok=True)
                (src / name).rename(dst / name)
                done.append(name)
    except OSError:
        for name in reversed(done):
            (dst / name).rename(src / name)
        raise


def copy_new(src, dst):
    if not Path(dst).exists():
        shutil.copy2(src, dst)


def turn_on(root):
    stash = root / STASH
    if (root / ".claude/genres").exists():
        return "已经是开启状态，没有改动。"
    is_game = any((root / n).exists() for n in ("project.godot", "ProjectSettings", "package.json")) or any(root.glob("*.uproject"))
    if not is_game and any(p.name != ".claude" for p in root.iterdir()):
        sys.exit(f"没有开启：{root} 不像游戏项目（没找到 Godot / Unity / Unreal / 网页工程文件）。")
    clash = [n for n in LOADED if (root / n).exists()]
    if clash:
        sys.exit("没有开启，项目里已有同名文件，不会覆盖：" + "、".join(clash))
    if not stash.exists():
        try:
            for name in LOADED:
                (stash / name).parent.mkdir(parents=True, exist_ok=True)
                (shutil.copytree if (TEMPLATE / name).is_dir() else shutil.copy2)(TEMPLATE / name, stash / name)
        except OSError:
            shutil.rmtree(stash, ignore_errors=True)
            raise
        shared = shutil.ignore_patterns("CLAUDE.md")
        for name in ("docs", "design", "production"):
            shutil.copytree(TEMPLATE / name, root / name, ignore=shared, copy_function=copy_new, dirs_exist_ok=True)
        copy_new(TEMPLATE / "project.yaml", root / "project.yaml")
    move_all(stash, root)
    shutil.rmtree(stash)
    return f"已开启：{root}"


def turn_off(root):
    stash = root / STASH
    if not (root / ".claude/genres").exists():
        return "本来就是关闭状态，没有改动。"
    if stash.exists():
        sys.exit(f"没有关闭：{stash} 已经存在，请先看看里面是什么。")
    move_all(root, stash)
    return f"已关闭：{root}（文件收进了 {STASH}，design、docs、production 和 project.yaml 没动）"


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    if len(sys.argv) not in (2, 3) or sys.argv[1] not in ("on", "off"):
        sys.exit(__doc__)
    project = Path(sys.argv[2] if len(sys.argv) == 3 else ".").resolve()
    print((turn_on if sys.argv[1] == "on" else turn_off)(project))
