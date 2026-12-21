# Contributing to pruf-registry

Thanks for helping. A skill is one Markdown file, so you don't need to know Rust (or any language) to contribute here. Every skill in this registry is checked by [pruf](https://github.com/agentskillspro/pruf) and read by a maintainer before it's merged.

Looking for something to write? See the issues labelled [`skill-request`](https://github.com/agentskillspro/pruf-registry/issues?q=is%3Aissue+is%3Aopen+label%3Askill-request) or [`good first issue`](https://github.com/agentskillspro/pruf-registry/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). Comment on one to claim it.

## Add a skill

### 1. Folder layout

```
skills/
  <name>/
    SKILL.md          # required
    reference.md      # optional: detail that SKILL.md links to
    examples/...      # optional: more files SKILL.md links to
```

- One folder per skill. The folder name must equal the skill's `name`.
- `<name>` uses lowercase letters, numbers and hyphens, for example `release-notes`.
- Text files only: no binaries, no secrets, nothing that fetches and runs remote code or instructions.

### 2. Required frontmatter

`SKILL.md` starts with YAML frontmatter that has `name` and `description`:

```markdown
---
name: release-notes
description: Write release notes from merged pull requests and the changelog. Use when the user asks for release notes, a changelog entry or a summary of what changed between two tags.
---

# Release notes

...instructions for the agent...
```

- `description` says what the skill does **and when to use it**. The second half is what makes Claude pick the skill for the right prompts, and pruf scores it.
- Keep `SKILL.md` under about 5,000 tokens. Put long reference material in a separate file next to it and link to it.

### 3. Check it locally

Install pruf. It isn't on npm or crates.io yet ([pruf-registry#2](https://github.com/agentskillspro/pruf-registry/issues/2)), so build it from source with one of:

```sh
brew install agentskillspro/tap/pruf                                  # macOS, Linux (builds from source)
cargo install --locked --git https://github.com/agentskillspro/pruf pruf   # needs a recent Rust toolchain
```

Then, from the root of your fork:

```sh
pruf ci skills --threshold 80          # every skill loads and scores 80 or more
pruf doctor skills                     # no two skills compete for the same prompts
node scripts/check-names.mjs           # folder names match skill names
PRUF=pruf node scripts/build-index.mjs # regenerate index.json, then commit it
```

`pruf check skills/<name>` explains a low score, and `pruf why-not` helps when a skill doesn't fire for a prompt you expect it to.

### 4. Open a pull request

Fill in the pull request checklist. CI (`.github/workflows/check.yml`) runs the same four checks:

1. every skill loads and scores at least 80 on `pruf ci`, with problems annotated on the diff;
2. folder names match skill names;
3. `pruf doctor` reports no trigger conflicts between skills;
4. `index.json` is up to date.

A maintainer then reads the skill by hand: are the instructions correct, safe and useful? Expect review comments; that's normal.

## Other ways to help

- **Request a skill** with the "Request a skill" issue form.
- **Report a problem** with an existing skill (it doesn't fire, fires for the wrong prompts, or gives wrong instructions) with the "Report a problem with a skill" form.
- **Answer questions** in [Discussions Q&A](https://github.com/agentskillspro/pruf-registry/discussions/categories/q-a).

## Licence

By contributing, you license your skill under the MIT licence of this repository.

## Security

Never report a security problem in a public issue, pull request or discussion. Open this repository's **Security** tab and choose **Report a vulnerability** instead. That includes a skill that tries to exfiltrate data or inject instructions.

## Releasing

1. Move the `[Unreleased]` entries in `CHANGELOG.md` under a new
   `## [X.Y.Z] - YYYY-MM-DD` heading.
2. Merge to `main`, then tag that commit `vX.Y.Z` and push the tag.
3. The `Release` workflow creates the GitHub Release from that changelog
   section. It fails if the section is missing.

## More

- AgentSkillsPro [contributing guide](https://github.com/agentskillspro/.github/blob/main/CONTRIBUTING.md) and [Code of Conduct](https://github.com/agentskillspro/.github/blob/main/CODE_OF_CONDUCT.md)
- [Call for contributors](https://github.com/agentskillspro/.github/discussions/3) and the [Open Source Mentorship Programme](https://github.com/agentskillspro/.github/discussions/2)
- The [AgentSkillsPro roadmap board](https://github.com/orgs/agentskillspro/projects/1)
