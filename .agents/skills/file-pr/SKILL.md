---
name: file-pr
description: Push, open or update a PR with the PR template and screen recordings, watch CI, and build PR stacks with `gh stack`. Use when the user asks to push, or to file, open, or create a PR or a stack.
---

# File a PR

This skill covers how to push and open a PR. The rules for branches,
commit and PR titles, one change per PR, issues and merging are in the
`guidelines` skill and the `project` skill, which wins ("Merging PRs",
"Tracking work in GitHub issues", "Branches, commits and merging");
follow them, don't restate them here.

An ask covers only what it names: push and PR are separate asks.

1. Before the first push, run the `housekeeping` short pass.
2. `gh pr view <branch> --json state,url`. Open: the push updates it. Merged or closed: stop and ask.
3. Push. If a pre-push hook flags a secret, remove the secret from the commits. Never bypass the hook.
4. Fill in [pr-template.md](pr-template.md) as `body.md` (drop the `Closes` line when there is no issue) next to the screenshots and recordings. From that folder, run `gh pr create --body-file body.md --attach <file>` (one `--attach` per file). Reference media as `![alt](./file.webm)`; `gh` rewrites the link. No `](./` may remain after. Add media later with `gh pr edit --attach`.
5. When the agent can show HTML in the thread (in T3 Code: `html_preview` then `html_render`), show the same evidence there too, so reviewers reading remotely can see it without local paths. Run `python3 <this skill>/evidence-page.py <scratchpad>/evidence.html "<caption>=<file>[,<file>...]" ...` with the key screenshots and recordings. Files after one caption sit side by side, so pass before and after as two files; never glue screenshots into one image with a filler colour. It embeds them in self-contained pages and splits large sets; show each page it prints. Never point to media by a local path alone.
6. Watch CI (the harness's PR watcher if there is one, else `gh pr checks <n> --watch`). A PR that only touches Markdown runs no CI (see "How it ships" in the `project` skill). On red, read only the failing step (`gh run view <id> --log-failed`), fix, push. After 2 red rounds, stop and report.

Fix a pushed branch with a new commit, and update it by merging its base. Never rewrite pushed history.

## Stacks

"Stack" means GitHub native stacked PRs via `gh stack`, not just a chained `--base`.

- New: `gh stack init <branch>`, `gh stack add <next>`, `gh stack submit`, then `gh pr ready` on each PR. Existing PRs: `gh stack link <bottom> ... <top>`.
- After a lower PR changes, merge it upward and push normally. Do not use `gh stack rebase` (avoid rebasing or force-pushing pushed branches).
- After the bottom PR is squash-merged, merge the default branch into the next PR. Its old copies of the bottom PR's files conflict; keep the next PR's side, then run the checks before you push.
- Before the bottom PR merges, retarget the next PR to the default branch, or GitHub closes it.
