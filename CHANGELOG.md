# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added
- Two skills: `pruf` (check, diagnose and fix Agent Skills with pruf) and
  `promptel` (typed prompt files you can compile into skills).
- CI that runs pruf on every skill: it must load, score 80 or more, have a
  folder name that matches its skill name, and not compete with another skill
  for the same prompts.
- `index.json` listing every skill, checked to be up to date in CI.
- Install paths for Claude Code and Codex, a guide to adding a skill, issue
  forms and a pull request template.

### Fixed
- scripts/check-names.mjs and scripts/build-index.mjs work from any directory (#13).

[Unreleased]: https://github.com/agentskillspro/pruf-registry/commits/main
