# styleharness

> **Open-source cross-agent harness** that equips any new or existing project with universal AI coding rules, structured documentation, a mandatory `CHANGELOG.md`, and live-fetched open-source UI/UX skills — in one command.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Open Source](https://img.shields.io/badge/Open%20Source-100%25-blue.svg)](#open-source--attributions)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](./package.json)

---

## Why `styleharness`?

When starting or working across multiple projects, you shouldn't have to manually recreate `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, Cursor/Copilot rules, `docs/`, `CHANGELOG.md`, and re-install UI/UX skills one by one.

`styleharness` solves this in **one command**:
1. **Works across all AI models & editors** — Claude (Claude Code), GPT/Codex, Gemini (Antigravity / Gemini CLI), Cursor, GitHub Copilot, and Windsurf all read the same project rules.
2. **Enforces engineering hygiene** — Every AI agent is instructed to log every code change in `CHANGELOG.md` and keep `docs/` up to date.
3. **Always up-to-date skills** — Instead of vendoring stale copies of skills inside this repository, `styleharness` fetches the **latest** versions of open-source UI/UX skills directly from their upstream GitHub repositories via `npx skills add`.

---

## Quick Start

Run inside any new or existing project directory:

```bash
npx github:<your-username>/styleharness
```

*(Preview everything first without writing any files using `--dry-run`:)*

```bash
npx github:<your-username>/styleharness --dry-run
```

### CLI Options

| Flag | Description |
| :--- | :--- |
| `--dry-run` | Print every file that would be created/updated and every `npx skills add` command that would run, without modifying disk. |
| `--force` | Overwrite existing rule, doc, and changelog files (still preserves existing `AGENTS.md` content by appending). |
| `--skip-skills` | Only install cross-agent rules, `docs/`, and `CHANGELOG.md` without fetching upstream skills. |
| `-h`, `--help` | Show CLI usage, file list, and upstream skill sources. |

### Prerequisites

- **Node.js** `>= 20` (`22+` recommended for `design-taste-frontend` scripts)
- **Python 3.x** (only required when running `ui-ux-pro-max`'s local `search.py` script)

---

## Transparency & Trust

`styleharness` is designed to be **100% auditable, predictable, and non-destructive**:

- **Zero npm dependencies:** Uses only built-in Node.js modules (`node:fs`, `node:path`, `node:child_process`, `node:url`). Nothing is hidden in `node_modules`.
- **Zero telemetry or analytics:** `styleharness` itself sends no network requests, collects no usage data, and runs no background daemons.
- **Non-destructive by default:**
  - Existing `CLAUDE.md`, `GEMINI.md`, `CHANGELOG.md`, and `docs/` files are **skipped** unless `--force` is passed.
  - If `AGENTS.md` already exists (for example, Next.js 16's generated `nextjs-agent-rules` block), `styleharness` **preserves** the existing content and appends the `## Project Rules (All AI Agents & Models)` section only if it isn't already present.
- **Inspect before running:** Use `--dry-run` or read [`bin/styleharness.mjs`](./bin/styleharness.mjs) (~165 lines of plain JavaScript) to see every single action.

### Exact File Manifest

Running `styleharness` creates or updates only these files in your target project:

| File | Purpose |
| :--- | :--- |
| `AGENTS.md` | Single source of truth for all AI agents (Codex/GPT, Antigravity, Cursor, Windsurf, etc.) |
| `CLAUDE.md` | Entrypoint for Claude Code (references `AGENTS.md`) |
| `GEMINI.md` | Entrypoint for Gemini / Antigravity (references `AGENTS.md`) |
| `.github/copilot-instructions.md` | Entrypoint for GitHub Copilot (references `AGENTS.md`) |
| `.cursor/rules/project-rules.mdc` | Always-on Cursor rule (references `AGENTS.md`) |
| `.agents/rules/project-rules.md` | Always-on `.agents` rule for Antigravity & compatible harnesses |
| `CHANGELOG.md` | Keep a Changelog starter file |
| `docs/README.md` | Documentation index |
| `docs/architecture.md` | Architecture & directory overview |
| `docs/development.md` | Prerequisites, workflow, and verification guide |

### Exact Upstream Commands Executed

Unless `--skip-skills` is passed, `styleharness` runs these exact `npx` commands in your project directory to fetch the latest skills from upstream:

```bash
npx --yes skills add nextlevelbuilder/ui-ux-pro-max-skill --skill * --agent antigravity claude-code cursor windsurf codex --copy -y
npx --yes skills add https://github.com/pbakaus/impeccable --skill * --agent antigravity claude-code cursor windsurf codex --copy -y
npx --yes skills add https://github.com/leonxlnx/taste-skill --skill * --agent antigravity claude-code cursor windsurf codex --copy -y
npx --yes skills add https://github.com/DietrichGebert/ponytail --skill * --agent antigravity claude-code cursor windsurf codex --copy -y
```

> **Optional for Claude Code users:** If you also want Ponytail's native Claude Code plugin hooks, you can run `/plugin marketplace add DietrichGebert/ponytail` and `/plugin install ponytail@ponytail` inside Claude Code.

> **Note for Next.js / ESLint / TypeScript projects:** Exclude the installed skill folders (`.agents/**`, `.claude/**`, `.cursor/**`, `.windsurf/**`) in `eslint.config.mjs` (`globalIgnores`) and `tsconfig.json` (`exclude`) so linters and typecheckers don't scan skill helper scripts.

---

## Updating Skills Later

Because skills are fetched live from upstream, you never need to update `styleharness` just to get newer skill versions. In any project where skills are installed, run:

```bash
npx skills update
```

---

## Open Source & Attributions

`styleharness` is **100% open source** under the [MIT License](./LICENSE).

It stands on the shoulders of these open-source projects:

- **[UI/UX Pro Max Skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** — Design intelligence, searchable palettes, typography, styles, charts, and UX/accessibility guidelines.
- **[Impeccable](https://github.com/pbakaus/impeccable)** by Paul Bakaus — Frontend craft, design critique, audit, and polish playbooks.
- **[Taste Skill](https://github.com/leonxlnx/taste-skill)** by Leon — Art direction, anti-slop layout rules, plain-language copywriting, and responsive inspection.
- **[Ponytail](https://github.com/DietrichGebert/ponytail)** by Dietrich Ayala — Anti-over-engineering ("lazy senior dev") rules, YAGNI minimalism, and code review/audit skills.
- **[skills CLI](https://skills.sh/)** — Open agent skills installer.

### Contributing

Contributions, bug reports, and improvements to templates or agent compatibility are welcome! Please log changes in [`CHANGELOG.md`](./CHANGELOG.md) under `## [Unreleased]` when submitting a PR.

---

## License

`styleharness` is licensed under the **[MIT License](./LICENSE)** — a permissive open-source license that allows anyone to freely use, copy, modify, merge, publish, distribute, sublicense, and sell copies of the software (including in commercial and private projects), provided the original copyright and permission notice are included. The software is provided "as is", without warranty of any kind.
