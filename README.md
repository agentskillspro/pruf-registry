# pruf registry

[![License](https://img.shields.io/github/license/agentskillspro/pruf-registry)](LICENSE)

Free, community-maintained [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
that are checked by [pruf](https://github.com/agentskillspro/pruf) before they're merged.

Every skill here:

- passes the Agent Skills spec checks (valid frontmatter, `name`, `description`), so Claude Code and Codex can load it;
- says what it does **and when to use it**, so Claude picks it for the right prompts;
- scores at least 80/100 on `pruf check`;
- doesn't compete with another skill in the registry for the same prompts.

## Use a skill

Copy its folder into your project's `.claude/skills/` for Claude Code or
`.agents/skills/` for Codex (or `~/.claude/skills/` / `~/.agents/skills/` for every project):

```sh
git clone --depth 1 https://github.com/agentskillspro/pruf-registry
cp -r pruf-registry/skills/pruf .claude/skills/    # Claude Code
cp -r pruf-registry/skills/pruf .agents/skills/    # Codex
```

`index.json` lists every skill with its description and quality score.

## Add a skill

1. Fork this repo and add `skills/<your-skill>/SKILL.md` (plus any files it references).
2. Check it locally with pruf (`brew install agentskillspro/tap/pruf`, or build it with
   `cargo install --locked --git https://github.com/agentskillspro/pruf pruf`; it isn't on npm yet):
   ```sh
   pruf ci skills --threshold 80
   pruf doctor skills
   ```
3. Open a pull request. CI runs the same checks and annotates any problems on the diff.

The folder name must match the skill's `name`. Skills must be MIT-compatible and must not
fetch or run remote code. See [CONTRIBUTING.md](CONTRIBUTING.md).

Part of [AgentSkillsPro](https://www.agentskillspro.com). MIT licensed.
