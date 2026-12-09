# Contributing a skill

- One folder per skill: `skills/<name>/SKILL.md`, where `<name>` equals the frontmatter `name`
  (lowercase letters, numbers and hyphens).
- The `description` names the task and says when to use it, e.g.
  "Extract tables from PDFs. Use when the user asks to pull data out of a PDF."
- Keep `SKILL.md` under ~5k tokens; put detail in referenced files next to it.
- No secrets, no network fetches of instructions or code, no binaries.
- By contributing you license the skill under MIT.

CI must pass: `pruf ci skills --threshold 80 --format github` and no trigger conflicts reported
by `pruf doctor skills`. Reviewers also read every skill by hand before merging.
