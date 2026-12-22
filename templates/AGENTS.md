## Project Rules (All AI Agents & Models)

These rules apply to **every AI coding agent** (Claude, GPT/Codex, Gemini/Antigravity, Cursor, Copilot, Windsurf, etc.) working in this repository:

### 1. Mandatory Changelog & Documentation
- **Every code change MUST be logged in `CHANGELOG.md`** under `## [Unreleased]` using [Keep a Changelog](https://keepachangelog.com/) categories (`Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`).
- **Keep `docs/` up to date**: Any change to architecture, routes, components, dependencies, environment variables, or workflows must also update the relevant file(s) in `docs/` (`docs/README.md`, `docs/architecture.md`, `docs/development.md`).
- Never consider a coding task complete until `CHANGELOG.md` (and `docs/` if applicable) has been updated.

### 2. Verification & Code Quality
- Run the project's lint, typecheck, and build/test commands after meaningful code changes to verify there are no regressions.
- Follow **Ponytail** (`ponytail`) principles: prefer the simplest complete solution using native platform/stdlib features, avoid speculative abstractions or unnecessary dependencies, while preserving security, validation, error handling, and tests.
- If using Next.js 16+, check `node_modules/next/dist/docs/` before using APIs that may differ from older Next.js versions.

### 3. Installed Skills (UI/UX & Engineering)
When building, reviewing, or modifying code and UI/UX, consult the installed project skills (located in `.agents/skills/` and `.claude/skills/`):
- **Ponytail** (`ponytail`, `ponytail-review`, `ponytail-audit`) — Anti-over-engineering, YAGNI minimalism, and plain-English code review.
- **UI/UX Pro Max** (`ui-ux-pro-max`) — Design system & style/palette/typography search (uses Python 3).
- **Impeccable** (`impeccable`) — Frontend craft, design critique, audit, and polish playbooks.
- **Taste Skill** (`design-taste-frontend` / `taste-copywriting`) — High-craft frontend art direction, anti-slop rules, and plain-language UX copy.
