"""Copy selected Markdown skills to an existing project. No network or overwrite."""
import argparse
import re
import sys
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1] / "skills"
AGENTS = {"codex": ".agents", "claude": ".claude"}


def plan(project, agent, selected):
    root = project.expanduser().resolve(strict=True)
    if not root.is_dir():
        raise ValueError(f"Expected a project directory at {root}")
    if SOURCE.is_symlink() or SOURCE.is_junction():
        raise ValueError("Expected a regular skills directory")
    copies = []
    for path in sorted(SOURCE.iterdir()):
        if selected and path.name not in selected:
            continue
        if not re.fullmatch(r"gamedev-craft-[a-z0-9]+(?:-[a-z0-9]+)*", path.name):
            raise ValueError(f"Unexpected skill name {path.name}")
        source = path / "SKILL.md"
        if (path.is_symlink() or path.is_junction() or not path.is_dir()
                or source.is_symlink() or not source.is_file()
                or set(path.iterdir()) != {source}):
            raise ValueError(f"Expected a single regular SKILL.md in {path}")
        content = source.read_bytes()
        dest = root / AGENTS[agent] / "skills" / path.name
        for parent in (dest.parent.parent, dest.parent, dest):
            if parent.is_symlink() or parent.is_junction() or (parent.exists() and not parent.is_dir()):
                raise ValueError(f"Unsafe destination {parent}")
        if dest.exists():
            raise ValueError(f"Already present. Review the existing folder at {dest}")
        copies.append((dest, content))
    missing = set(selected) - {dest.name for dest, _ in copies}
    if missing:
        raise ValueError(f"Unknown skills {sorted(missing)}")
    if not copies:
        raise ValueError("No matching skills")
    return copies


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--agent", choices=AGENTS, required=True)
    parser.add_argument("--project", type=Path, required=True)
    parser.add_argument("--dry-run", action="store_true", help="List destinations without writing")
    parser.add_argument("skills", nargs="+", help="Folder names or the single word all")
    args = parser.parse_args()
    if sys.version_info < (3, 12):
        parser.error("Use Python 3.12 or newer, or copy the skill folder manually.")
    selected = [] if args.skills == ["all"] else args.skills
    try:
        for dest, data in plan(args.project, args.agent, selected):
            file = dest / "SKILL.md"
            if args.dry_run:
                print(f"Would create {file}")
                continue
            dest.mkdir(parents=True, exist_ok=False)
            with file.open("xb") as out:
                out.write(data)
            if file.read_bytes() != data:
                raise OSError(f"Verification failed for {file}")
            print(f"Installed {file}")
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
