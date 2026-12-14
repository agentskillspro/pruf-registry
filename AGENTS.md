# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

A registry of free Agent Skills. Each skill is `skills/<name>/SKILL.md` plus any files it links to. There is no application code: `scripts/` holds two small Node scripts that CI uses.

## Commands

pruf isn't on npm yet ([#2](https://github.com/agentskillspro/pruf-registry/issues/2)). Install it with `brew install agentskillspro/tap/pruf` or `cargo install --locked --git https://github.com/agentskillspro/pruf pruf`.

```sh
pruf ci skills --threshold 80          # every skill loads and scores 80+
pruf doctor skills                     # no trigger conflicts between skills
node scripts/check-names.mjs           # folder name == frontmatter name
PRUF=pruf node scripts/build-index.mjs # regenerate index.json (commit it)
```

These match `.github/workflows/check.yml`.

## Conventions

- The folder name equals the frontmatter `name`: lowercase letters, numbers, hyphens.
- `description` states what the skill does and when to use it.
- `SKILL.md` stays under about 5,000 tokens; longer material goes in a linked file.
- Text only. No binaries, secrets, or instructions to fetch and run remote code.

## Don't

- Don't edit `index.json` by hand; regenerate it.
- Don't change another skill's description to resolve a trigger conflict without saying so in the PR.
- Don't add a skill you haven't tried in an agent.

## Picking work

Issues labelled `agent-ready` name the files and say when the work is done. Skill ideas are labelled `skill-request`. All open work is on the [AgentSkillsPro roadmap board](https://github.com/orgs/agentskillspro/projects/1). See [CONTRIBUTING.md](CONTRIBUTING.md).
