#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATES_DIR = path.resolve(__dirname, "..", "templates");

const args = new Set(process.argv.slice(2));
const isDryRun = args.has("--dry-run");
const isForce = args.has("--force");
const skipSkills = args.has("--skip-skills");
const showHelp = args.has("--help") || args.has("-h");

const AGENTS_SECTION_MARKER = "## Project Rules (All AI Agents & Models)";

const UPSTREAM_SKILLS = [
  {
    name: "UI/UX Pro Max",
    source: "nextlevelbuilder/ui-ux-pro-max-skill",
  },
  {
    name: "Impeccable",
    source: "https://github.com/pbakaus/impeccable",
  },
  {
    name: "Taste Skill",
    source: "https://github.com/leonxlnx/taste-skill",
  },
  {
    name: "Ponytail",
    source: "https://github.com/DietrichGebert/ponytail",
  },
];

const TARGET_AGENTS = [
  "antigravity",
  "claude-code",
  "cursor",
  "windsurf",
  "codex",
];

const TEMPLATE_FILES = [
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "CHANGELOG.md",
  ".github/copilot-instructions.md",
  ".cursor/rules/project-rules.mdc",
  ".agents/rules/project-rules.md",
  "docs/README.md",
  "docs/architecture.md",
  "docs/development.md",
];

function printHelp() {
  console.log(`
styleharness v0.1.0 — Open-source cross-agent rules, docs & UI/UX skills harness

Usage:
  npx styleharness [options]
  npx github:<your-username>/styleharness [options]

Options:
  --dry-run       Preview every file and command without making changes
  --force         Overwrite existing rule, doc, and changelog files
  --skip-skills   Only install rules, docs, and CHANGELOG.md (skip npx skills add)
  -h, --help      Show this help message

What it creates in the current directory:
  - AGENTS.md, CLAUDE.md, GEMINI.md
  - .github/copilot-instructions.md
  - .cursor/rules/project-rules.mdc
  - .agents/rules/project-rules.md
  - CHANGELOG.md
  - docs/README.md, docs/architecture.md, docs/development.md

Upstream open-source skills fetched live (unless --skip-skills):
  - nextlevelbuilder/ui-ux-pro-max-skill
  - https://github.com/pbakaus/impeccable
  - https://github.com/leonxlnx/taste-skill
  - https://github.com/DietrichGebert/ponytail
`);
}

function logAction(status, target, detail = "") {
  const suffix = detail ? ` (${detail})` : "";
  console.log(`  [${status}] ${target}${suffix}`);
}

function installTemplateFile(cwd, relPath) {
  const srcPath = path.join(TEMPLATES_DIR, relPath);
  const destPath = path.join(cwd, relPath);
  const templateContent = fs.readFileSync(srcPath, "utf8");

  if (relPath === "AGENTS.md" && fs.existsSync(destPath)) {
    const existing = fs.readFileSync(destPath, "utf8");
    if (existing.includes(AGENTS_SECTION_MARKER) && !isForce) {
      logAction("skip", relPath, "project rules already present");
      return;
    }

    if (!existing.includes(AGENTS_SECTION_MARKER)) {
      const merged = `${existing.trimEnd()}\n\n${templateContent}`;
      if (isDryRun) {
        logAction("dry-run", relPath, "would append project rules to existing AGENTS.md");
      } else {
        fs.writeFileSync(destPath, merged, "utf8");
        logAction("updated", relPath, "appended project rules, preserved existing content");
      }
      return;
    }
  }

  if (fs.existsSync(destPath) && !isForce) {
    logAction("skip", relPath, "already exists; use --force to overwrite");
    return;
  }

  if (isDryRun) {
    logAction("dry-run", relPath, fs.existsSync(destPath) ? "would overwrite" : "would create");
    return;
  }

  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, templateContent, "utf8");
  logAction(fs.existsSync(destPath) && isForce ? "wrote" : "created", relPath);
}

function installUpstreamSkills(cwd) {
  console.log("\nInstalling upstream open-source skills...");

  for (const skill of UPSTREAM_SKILLS) {
    const npxArgs = [
      "--yes",
      "skills",
      "add",
      skill.source,
      "--skill",
      "*",
      "--agent",
      ...TARGET_AGENTS,
      "--copy",
      "-y",
    ];

    if (isDryRun) {
      logAction("dry-run", `npx ${npxArgs.join(" ")}`, skill.name);
      continue;
    }

    console.log(`\n-> Fetching ${skill.name} from ${skill.source}...`);
    const result = spawnSync("npx", npxArgs, {
      cwd,
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    if (result.status !== 0) {
      console.error(`\n[error] Failed to install ${skill.name} (exit code ${result.status ?? "unknown"}).`);
      process.exit(result.status ?? 1);
    }
  }
}

function main() {
  if (showHelp) {
    printHelp();
    return;
  }

  const cwd = process.cwd();
  console.log(`\nstyleharness v0.1.0${isDryRun ? " (DRY RUN)" : ""}`);
  console.log(`Target directory: ${cwd}\n`);
  console.log("Setting up cross-agent rules, docs, and changelog...");

  for (const relPath of TEMPLATE_FILES) {
    installTemplateFile(cwd, relPath);
  }

  if (skipSkills) {
    console.log("\n[skip] Skipping upstream skill installation (--skip-skills).");
  } else {
    installUpstreamSkills(cwd);
  }

  console.log("\nDone! Next steps:");
  console.log("  1. Review AGENTS.md and customize any project-specific conventions.");
  console.log("  2. Keep CHANGELOG.md and docs/ updated with every code change.");
  console.log("  3. Note: ui-ux-pro-max requires Python 3.x for its local search script.\n");
}

main();
