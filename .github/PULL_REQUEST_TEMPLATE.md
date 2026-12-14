## What this adds or changes

<!-- One or two sentences. Link the issue if there is one: "Closes #12". -->

## Checklist

- [ ] The skill lives in `skills/<name>/SKILL.md`, and the folder name equals the frontmatter `name`.
- [ ] `description` says what the skill does **and when to use it**.
- [ ] `pruf ci skills --threshold 80` passes locally.
- [ ] `pruf doctor skills` reports no trigger conflicts.
- [ ] I regenerated `index.json` (`PRUF=pruf node scripts/build-index.mjs`) and committed it.
- [ ] No secrets, binaries, or instructions to fetch and run remote code.
- [ ] I wrote this skill or have the right to contribute it, and I license it under MIT.
- [ ] I tried the skill in an agent (say which below).

## How I tested it

<!-- Agent and model, and two or three prompts you tried. -->
