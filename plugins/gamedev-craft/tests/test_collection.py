"""Offline release checks. No agent, game engine or network access required."""
import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
NAMES = sorted(p.name for p in SKILLS.iterdir())
# Whole-game skills. They have no Build it section and no lessons of their own.
GENERALISTS = {"gamedev-craft-audit", "gamedev-craft-concept", "gamedev-craft-director"}


def read(path):
    return path.read_text(encoding="utf-8")


class Collection(unittest.TestCase):
    def test_portable_entrypoints(self):
        descriptions = set()
        for name in NAMES:
            with self.subTest(name=name):
                self.assertRegex(name, r"^gamedev-craft-[a-z0-9]+(?:-[a-z0-9]+)*$")
                self.assertLessEqual(len(name), 64)
                folder = SKILLS / name
                self.assertEqual(list(folder.iterdir()), [folder / "SKILL.md"])
                raw = read(folder / "SKILL.md")
                prefix, meta, body = raw.split("---\n", 2)
                self.assertEqual(prefix, "")
                identity, description = meta.splitlines()
                self.assertEqual(identity, "name: " + name)
                self.assertTrue(description.startswith("description: "))
                text = json.loads(description.removeprefix("description: "))
                self.assertIsInstance(text, str)
                self.assertTrue(0 < len(text.strip()) <= 1024)
                self.assertNotIn(text, descriptions)
                descriptions.add(text)
                self.assertTrue(body.strip())
                self.assertNotRegex(raw, r"[\x00-\x08\x0b-\x1f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]")
                self.assertNotRegex(raw, r"(?i)(?:\b[a-z]:[\\/]|/Users/|/home/|file://|<!--|<script|\[TODO:)")
                # Skills stay general. Only the docs name the games the lessons came from.
                self.assertNotRegex(raw, r"(?i)lullwood|kringle|\bilo\b")
                if name in GENERALISTS:
                    self.assertNotIn("\n## Build it\n", body)
                else:
                    self.assertEqual(body.count("\n## Build it\n"), 1)
                    section = body.split("\n## Build it\n", 1)[1].split("\n## ", 1)[0]
                    self.assertGreaterEqual(section.count("\n- "), 3)

    def test_documented_skills_and_lessons(self):
        for file in ("README.md", "docs/evaluations.md"):
            listed = re.findall(r"\[gamedev-craft-[a-z0-9-]+\]\((?:\.\./)?skills/([^/]+)/SKILL.md\)", read(ROOT / file))
            self.assertEqual(sorted(set(listed)), NAMES)
        rows = re.findall(r"^\| (\d+) \| .*?\.\./skills/([^/]+)/SKILL.md\) \|$",
                          read(ROOT / "docs/lessons.md"), re.MULTILINE)
        self.assertEqual([int(n) for n, _ in rows], list(range(1, 61)))
        self.assertEqual({name for _, name in rows}, set(NAMES) - GENERALISTS)
        readme = read(ROOT / "README.md")
        self.assertIn(f"**{len(NAMES)} Agent Skills", readme)
        self.assertIn(f"{len(NAMES) - len(GENERALISTS)} specialist skills", readme)

    def test_local_links_and_images(self):
        for doc in ROOT.rglob("*.md"):
            for target in re.findall(r"\]\(([^)]+)\)", read(doc)):
                if target.startswith(("https://", "#")):
                    continue
                path = (doc.parent / target).resolve()
                self.assertTrue(path.is_relative_to(ROOT) and path.exists(), target)
        for image in (ROOT / "assets").glob("*.jpg"):
            self.assertIn("assets/" + image.name, read(ROOT / "README.md"))
            self.assertTrue(image.read_bytes().startswith(b"\xff\xd8\xff"))


class Installer(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.project = Path(tmp.name) / "sample game"
        self.project.mkdir()

    def install(self, agent, *args, succeeds=True):
        cmd = [sys.executable, "-B", str(ROOT / "tools/install.py"),
               "--agent", agent, "--project", str(self.project), *args]
        run = subprocess.run(cmd, capture_output=True, text=True, timeout=15)
        self.assertEqual(run.returncode == 0, succeeds, run.stderr)
        return run

    def test_install_all_and_compare_both_clients(self):
        for agent, base in (("codex", ".agents"), ("claude", ".claude")):
            self.install(agent, "all")
            dest = self.project / base / "skills"
            self.assertEqual(sorted(p.name for p in dest.iterdir()), NAMES)
            for name in NAMES:
                self.assertEqual((dest / name / "SKILL.md").read_bytes(),
                                 (SKILLS / name / "SKILL.md").read_bytes())

    def test_dry_run_and_unknown_name_leave_project_untouched(self):
        run = self.install("codex", "--dry-run", "gamedev-craft-controls")
        self.assertIn("gamedev-craft-controls", run.stdout)
        self.install("claude", "gamedev-craft-controls", "../other", succeeds=False)
        self.assertEqual(list(self.project.iterdir()), [])

    def test_conflict_prevents_partial_install(self):
        self.install("codex", "gamedev-craft-movement")
        dest = self.project / ".agents/skills"
        existing = dest / "gamedev-craft-movement/SKILL.md"
        existing.write_text("Custom local edits", encoding="utf-8")
        self.install("codex", "gamedev-craft-audio", "gamedev-craft-movement", succeeds=False)
        self.assertEqual(read(existing), "Custom local edits")
        self.assertFalse((dest / "gamedev-craft-audio").exists())

    def test_redirected_parent(self):
        outside = self.project.parent / "other"
        outside.mkdir()
        try:
            (self.project / ".agents").symlink_to(outside, target_is_directory=True)
        except OSError as error:
            self.skipTest(f"Creating a test symlink requires permission on this host ({error})")
        self.install("codex", "gamedev-craft-audio", succeeds=False)
        self.assertEqual(list(outside.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
