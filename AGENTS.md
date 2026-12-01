# Agent instructions

The working guidelines for this repo are skills in `.agents/skills/`, one
folder per skill with a `SKILL.md` (the open Agent Skills format). They
apply to every coding agent; `.claude/skills` is a symlink to the same
folder for Claude Code.

If your agent doesn't load skills by itself:

1. Before any work, read `.agents/skills/website-guidelines/SKILL.md`.
2. Read the `description` at the top of every other
   `.agents/skills/*/SKILL.md`, and read the whole file whenever it says
   it applies to what you're doing (for example, `housekeeping` before
   finishing any change).
3. Paths inside a skill are relative to the repo root.
