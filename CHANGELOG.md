# Changelog

All notable changes to `styleharness` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Added [Ponytail](https://github.com/DietrichGebert/ponytail) (`ponytail`, `ponytail-review`, `ponytail-audit`, etc.) to upstream skills installed by `bin/styleharness.mjs`.
- Updated `templates/AGENTS.md`, `templates/CLAUDE.md`, `templates/docs/README.md`, and `README.md` with Ponytail anti-over-engineering guidance and attribution.
- Added an explicit MIT License description section to `README.md`.

## [0.1.0] - 2026-12-22

### Added
- Initial open-source release of `styleharness` CLI (`bin/styleharness.mjs`).
- Cross-agent rule templates (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/project-rules.mdc`, `.agents/rules/project-rules.md`).
- Starter `CHANGELOG.md` and `docs/` templates (`README.md`, `architecture.md`, `development.md`).
- Live installation of upstream open-source UI/UX skills (`ui-ux-pro-max`, `impeccable`, `taste-skill`) via `npx skills add`.
- Support for `--dry-run`, `--force`, `--skip-skills`, and `--help` flags for full transparency.
- Detailed `README.md` documenting exact file outputs, upstream sources, transparency guarantees, and MIT open-source licensing.
