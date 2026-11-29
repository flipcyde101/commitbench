# Changelog

All notable changes to commitbench are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed
- Test cleanup retries temporary-folder removal. On Windows a just-killed process can hold its working folder for a moment, which made the timeout test fail with EPERM about 1 run in 6 under load.

### Changed
- README leads with the problem and a 30-second quick start with recorded output, and adds install options.

### Added
- Demo video and poster under `docs/media`.
- This changelog and a launch post draft (`docs/launch-draft.md`).

## [0.1.0] - 2026-11-21

First public release.

### Added
- `commitbench mine`: finds recent commits that change both source and tests, and turns each into a task with a redacted prompt and a hidden test patch.
- Pre-flight validation: a task counts only if the base commit plus hidden tests fails and the fix commit passes.
- Leak-proof sandboxes built from `git archive`: one commit, no remotes, tags or reflogs, checked by `verifyZeroGitLeak` before every run.
- `commitbench compare`: runs two headless agent commands as variants A and B with bounded parallelism and process-tree timeouts.
- Hidden grading with `fail_to_pass` and `pass_to_pass`, and a reset of any agent edits to hidden test files.
- Run store in `node:sqlite`; terminal, Markdown, JSON and standalone HTML reports.
- `commitbench --demo`: a self-contained run with three fixture tasks and two simulated variants.
- Programmatic API.

[Unreleased]: https://github.com/flipcyde101/commitbench/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/flipcyde101/commitbench/releases/tag/v0.1.0
