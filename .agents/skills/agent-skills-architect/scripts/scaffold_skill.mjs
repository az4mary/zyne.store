#!/usr/bin/env node
/**
 * Idempotent Tier-A/B Agent Skills directory scaffolder.
 *
 * Pure zero-dependency Node.js ESM (Node >= 18). Non-interactive, UTF-8
 * (no BOM), LF line endings, POSIX '/' relative links, recursively sorted JSON.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

// ---------------------------------------------------------------------------
// Justified Constants (eliminating magic numbers per Agentic CLI Laws)
// ---------------------------------------------------------------------------

// Exit codes frozen by _consult_contract.md Section 3.2
const EXIT_OK = 0;         // Scaffold completed (or clean dry-run / idempotent no-op)
const EXIT_CONFLICT = 1;   // Invalid slug/spec validation OR existing-file conflict without --force
const EXIT_CLI_ERROR = 2;  // CLI argument or filesystem I/O error

// Spec slug constraints (agentskills.io + Anthropic quick_validate.py + Skills API)
const SLUG_MAX_CHARS = 64;
const SLUG_ASCII_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_NAME_WORDS = ["anthropic", "claude"];

// Default parent directory for universal Agent Skills discovery
const DEFAULT_TARGET_DIR = ".agents/skills";

// ---------------------------------------------------------------------------
// Deterministic JSON & Path Helpers
// ---------------------------------------------------------------------------

function sortKeysDeep(value) {
  if (Array.isArray(value)) return value.map(sortKeysDeep);
  if (value !== null && typeof value === "object") {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortKeysDeep(value[key]);
    }
    return out;
  }
  return value;
}

function stableJsonStringify(value, space = 2) {
  return JSON.stringify(sortKeysDeep(value), null, space);
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

// ---------------------------------------------------------------------------
// Validation & Deterministic File Content Generators
// ---------------------------------------------------------------------------

function validateSlug(rawSlug) {
  const slug = String(rawSlug ?? "").trim().normalize("NFKC");
  if (!slug) {
    return { slug: null, error: "Skill slug must not be empty." };
  }
  if (slug.length > SLUG_MAX_CHARS) {
    return { slug: null, error: `Skill slug exceeds ${SLUG_MAX_CHARS} characters (${slug.length} chars).` };
  }
  if (!SLUG_ASCII_RE.test(slug)) {
    return {
      slug: null,
      error: `Invalid slug '${slug}': must match ASCII lowercase kebab-case ^[a-z0-9]+(-[a-z0-9]+)*$.`,
    };
  }
  for (const reserved of RESERVED_NAME_WORDS) {
    if (slug.includes(reserved)) {
      return { slug: null, error: `Invalid slug '${slug}': contains reserved word '${reserved}'.` };
    }
  }
  return { slug, error: null };
}

function slugToTitle(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function renderSkillMd(slug, tier, withScripts, withEvals) {
  const title = slugToTitle(slug);
  const description =
    `Execute ${title.toLowerCase()} workflows with deterministic validation and modular references. ` +
    "Use when a task explicitly matches this domain; do not activate for unrelated general coding.";

  const routingRows = [
    "| Core workflow rules and edge cases | [references/guide.md](references/guide.md) |",
  ];
  if (withScripts) {
    routingRows.push("| Deterministic CLI helper (`--help` first) | [scripts/run.mjs](scripts/run.mjs) |");
  }
  if (tier === "b") {
    routingRows.push("| Codex UI and implicit invocation policy | [agents/openai.yaml](agents/openai.yaml) |");
  }
  if (withEvals) {
    routingRows.push("| Benchmark tasks and trigger dataset | [evals/evals.json](evals/evals.json) |");
  }

  const scriptSection = withScripts
    ? "\n## CLI Execution Contract\n\n" +
      "- Run `node scripts/run.mjs --help` before reading script source.\n" +
      "- Run `node scripts/run.mjs --json` for deterministic machine-readable output.\n"
    : "";

  return (
    "---\n" +
    `name: ${slug}\n` +
    `description: "${description}"\n` +
    'license: "Apache-2.0"\n' +
    "metadata:\n" +
    '  author: "team"\n' +
    '  version: "0.1.0"\n' +
    "---\n\n" +
    `# ${title}\n\n` +
    "## Invariants\n\n" +
    "- Resolve all relative links against this skill root using POSIX `/` paths.\n" +
    "- Load only the specific reference file required for the active step.\n" +
    "- Keep outputs concise, verified, and deterministic.\n\n" +
    "## Routing Table\n\n" +
    "| Need | Load On Demand |\n" +
    "| :--- | :--- |\n" +
    routingRows.join("\n") +
    "\n\n" +
    "## Workflow\n\n" +
    "1. Clarify the user objective, target scope, and verification criteria.\n" +
    "2. Load [references/guide.md](references/guide.md) only if domain specifics are needed.\n" +
    "3. Execute changes cleanly and verify every invariant before responding.\n" +
    scriptSection +
    "\n" +
    "## Verification & Stop Criteria\n\n" +
    "- Confirm all requested deliverables exist and satisfy domain constraints.\n" +
    "- Stop and report blockers explicitly rather than guessing on missing prerequisites.\n"
  );
}

function renderReferenceGuide(slug, tier) {
  const title = slugToTitle(slug);
  const tierNote =
    tier === "b"
      ? "Tier B adds `agents/openai.yaml` sidecar metadata while keeping `SKILL.md` frontmatter strictly within the 6-field core schema."
      : "Tier A restricts `SKILL.md` frontmatter to the universal 6-field core schema.";

  return (
    `# ${title} — Reference Guide\n\n` +
    "## Scope & Table of Contents\n\n" +
    "Scope: Domain workflow rules, boundaries, and verification criteria loaded on demand.\n\n" +
    "- [1. Domain Rules](#1-domain-rules)\n" +
    "- [2. Portability Notes](#2-portability-notes)\n" +
    "- [3. Verification Checklist](#3-verification-checklist)\n\n" +
    "## 1. Domain Rules\n\n" +
    "- Replace this placeholder with concrete domain invariants, schemas, and examples.\n" +
    "- Keep this module focused on a single cohesive topic and under 250 lines.\n\n" +
    "## 2. Portability Notes\n\n" +
    `- ${tierNote}\n` +
    "- Keep all file references 1 level deep from the skill root with POSIX `/` separators.\n\n" +
    "## 3. Verification Checklist\n\n" +
    "- [ ] Frontmatter `name` matches parent directory name.\n" +
    "- [ ] Relative links resolve cleanly inside the skill root.\n" +
    "- [ ] Files use UTF-8 (no BOM) and LF line endings.\n"
  );
}

function renderOpenaiSidecar(slug) {
  const title = slugToTitle(slug);
  return (
    "interface:\n" +
    `  display_name: "${title}"\n` +
    `  short_description: "Run ${title.toLowerCase()} workflows with deterministic checks."\n` +
    "policy:\n" +
    "  allow_implicit_invocation: true\n"
  );
}

function renderStarterScript(slug) {
  return (
    "#!/usr/bin/env node\n" +
    `/** Non-interactive deterministic helper CLI for ${slug} (Node >= 18 ESM). */\n\n` +
    'import process from "node:process";\n\n' +
    "const EXIT_OK = 0;  // Normal execution\n" +
    "const EXIT_ERR = 2; // Invalid arguments\n\n" +
    "const args = process.argv.slice(2);\n" +
    'if (args.includes("--help") || args.includes("-h")) {\n' +
    `  process.stdout.write("Usage: node scripts/run.mjs [--json] [--help]\\n");\n` +
    "  process.exit(EXIT_OK);\n" +
    "}\n" +
    'const unknown = args.filter((a) => a !== "--json");\n' +
    "if (unknown.length > 0) {\n" +
    '  process.stderr.write(`run.mjs: error: unknown argument(s): ${unknown.join(", ")}\\n`);\n' +
    "  process.exit(EXIT_ERR);\n" +
    "}\n" +
    `const payload = { skill: "${slug}", status: "OK" };\n` +
    'if (args.includes("--json")) {\n' +
    '  process.stdout.write(JSON.stringify(payload, null, 2) + "\\n");\n' +
    "} else {\n" +
    '  process.stdout.write(`${payload.skill}: ${payload.status}\\n`);\n' +
    "}\n"
  );
}

function renderEvalsJson(slug) {
  const payload = {
    evals: [
      {
        assertions: [
          "Follows invariants defined in SKILL.md",
          "Produces verifiable, deterministic output",
        ],
        id: `${slug}-case-1`,
        prompt: `Apply the ${slug} workflow to a representative workspace task.`,
      },
    ],
    skill: slug,
    version: "1.0",
  };
  return stableJsonStringify(payload, 2) + "\n";
}

function renderTriggerQueriesJson(slug) {
  const payload = {
    skill: slug,
    split_ratio: "60/40",
    train: [
      { expected_trigger: true, query: `Help me run a ${slug} workflow on this module.` },
      { expected_trigger: false, query: "Fix a CSS alignment bug in the homepage header." },
    ],
    validation: [
      { expected_trigger: true, query: `Validate our project deliverables using ${slug}.` },
      { expected_trigger: false, query: "Explain how HTTP caching headers work in browsers." },
    ],
  };
  return stableJsonStringify(payload, 2) + "\n";
}

function buildFilePlan(slug, tier, withScripts, withEvals) {
  const plan = {
    "SKILL.md": renderSkillMd(slug, tier, withScripts, withEvals),
    "references/guide.md": renderReferenceGuide(slug, tier),
  };
  if (tier === "b") {
    plan["agents/openai.yaml"] = renderOpenaiSidecar(slug);
  }
  if (withScripts) {
    plan["scripts/run.mjs"] = renderStarterScript(slug);
  }
  if (withEvals) {
    plan["evals/evals.json"] = renderEvalsJson(slug);
    plan["evals/trigger_queries.json"] = renderTriggerQueriesJson(slug);
  }
  const sorted = {};
  for (const k of Object.keys(plan).sort()) {
    sorted[k] = plan[k];
  }
  return sorted;
}

// ---------------------------------------------------------------------------
// Idempotent Execution Engine
// ---------------------------------------------------------------------------

function executeScaffold(skillDir, filePlan, dryRun, force) {
  const created = [];
  const unchanged = [];
  const overwritten = [];
  const conflicts = [];

  for (const [relPosix, content] of Object.entries(filePlan)) {
    const dest = path.join(skillDir, relPosix);
    const desiredBuf = Buffer.from(content, "utf8");

    if (fs.existsSync(dest)) {
      const stat = fs.statSync(dest);
      if (stat.isDirectory()) {
        conflicts.push(relPosix);
        continue;
      }
      const existingBuf = fs.readFileSync(dest);
      if (existingBuf.equals(desiredBuf)) {
        unchanged.push(relPosix);
        continue;
      }
      if (!force) {
        conflicts.push(relPosix);
        continue;
      }
      overwritten.push(relPosix);
    } else {
      created.push(relPosix);
    }
  }

  if (conflicts.length > 0) {
    return {
      result: { conflicts, created, overwritten, unchanged },
      exitCode: EXIT_CONFLICT,
    };
  }

  if (!dryRun) {
    for (const relPosix of [...created, ...overwritten]) {
      const dest = path.join(skillDir, relPosix);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, filePlan[relPosix], "utf8");
    }
  }

  return {
    result: { conflicts, created, overwritten, unchanged },
    exitCode: EXIT_OK,
  };
}

// ---------------------------------------------------------------------------
// CLI Argument Parser & Entrypoint
// ---------------------------------------------------------------------------

function printHelp(stream = process.stdout) {
  const help = [
    "Usage: node scripts/scaffold_skill.mjs --name SLUG [options]",
    "",
    "Idempotent Tier-A/B Agent Skills directory scaffolder (UTF-8 no BOM, LF, POSIX paths).",
    "",
    "Options:",
    "  --name SLUG         ASCII lowercase kebab-case skill slug (1-64 chars; required)",
    `  --target DIR        Parent directory for <DIR>/<SLUG>/ (default: ${DEFAULT_TARGET_DIR})`,
    "  --tier a|b          Portability tier: 'a' (universal 6-field) or 'b' (+agents/openai.yaml)",
    "  --with-scripts      Include non-interactive starter CLI at scripts/run.mjs",
    "  --with-evals        Include evals/evals.json and evals/trigger_queries.json starters",
    "  --dry-run           Plan files and detect conflicts without modifying disk",
    "  --force             Overwrite existing differing files in target skill directory",
    "  --json              Emit recursively sorted JSON summary to stdout",
    "  --help, -h          Show this help message and exit 0",
    "",
    "Exit codes:",
    "  0  Success (or clean dry-run / idempotent no-op)",
    "  1  Slug validation error or existing-file conflict without --force",
    "  2  CLI argument or filesystem I/O error",
    "",
    "Examples:",
    "  node scripts/scaffold_skill.mjs --name audit-sql-migrations --target .agents/skills --dry-run --json",
    "  node scripts/scaffold_skill.mjs --name audit-sql-migrations --target .agents/skills --tier b --with-scripts --with-evals",
  ].join("\n");
  stream.write(help + "\n");
}

function parseCliArgs(argv) {
  const opts = {
    dryRun: false,
    emitJson: false,
    force: false,
    help: false,
    name: null,
    target: DEFAULT_TARGET_DIR,
    tier: "a",
    withEvals: false,
    withScripts: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
      return opts;
    }
    if (arg === "--name") {
      if (i + 1 >= argv.length) throw new Error("Missing value for --name.");
      opts.name = argv[++i];
    } else if (arg.startsWith("--name=")) {
      opts.name = arg.slice("--name=".length);
    } else if (arg === "--target") {
      if (i + 1 >= argv.length) throw new Error("Missing value for --target.");
      opts.target = argv[++i];
    } else if (arg.startsWith("--target=")) {
      opts.target = arg.slice("--target=".length);
    } else if (arg === "--tier") {
      if (i + 1 >= argv.length) throw new Error("Missing value for --tier.");
      opts.tier = argv[++i].toLowerCase();
    } else if (arg.startsWith("--tier=")) {
      opts.tier = arg.slice("--tier=".length).toLowerCase();
    } else if (arg === "--with-scripts") {
      opts.withScripts = true;
    } else if (arg === "--with-evals") {
      opts.withEvals = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--json") {
      opts.emitJson = true;
    } else {
      throw new Error(`Unknown option or argument: ${arg}`);
    }
  }

  if (opts.name === null) {
    throw new Error("Missing required option: --name SLUG.");
  }
  if (opts.tier !== "a" && opts.tier !== "b") {
    throw new Error(`Invalid --tier '${opts.tier}': must be 'a' or 'b'.`);
  }
  return opts;
}

function emitOutput(payload, asJson) {
  if (asJson) {
    process.stdout.write(stableJsonStringify(payload, 2) + "\n");
    return;
  }
  const mode = payload.dry_run ? "DRY-RUN" : "APPLY";
  process.stdout.write(`SCAFFOLD [${mode}] status=${payload.status} slug=${payload.slug} tier=${payload.tier}\n`);
  process.stdout.write(`skill_dir: ${payload.skill_dir}\n`);
  if (payload.created.length) process.stdout.write(`created (${payload.created.length}): ${payload.created.join(", ")}\n`);
  if (payload.overwritten.length) process.stdout.write(`overwritten (${payload.overwritten.length}): ${payload.overwritten.join(", ")}\n`);
  if (payload.unchanged.length) process.stdout.write(`unchanged (${payload.unchanged.length}): ${payload.unchanged.join(", ")}\n`);
  if (payload.conflicts.length) process.stdout.write(`conflicts (${payload.conflicts.length}): ${payload.conflicts.join(", ")}\n`);
  if (payload.error) process.stdout.write(`error: ${payload.error}\n`);
}

function main(argv) {
  let opts;
  try {
    opts = parseCliArgs(argv);
  } catch (err) {
    process.stderr.write(`scaffold_skill.mjs: error: ${err.message}\n`);
    process.stderr.write("Run 'node scripts/scaffold_skill.mjs --help' for usage.\n");
    return EXIT_CLI_ERROR;
  }

  if (opts.help) {
    printHelp(process.stdout);
    return EXIT_OK;
  }

  const { slug, error: slugErr } = validateSlug(opts.name);
  if (slugErr || !slug) {
    process.stderr.write(`scaffold_skill.mjs: error: ${slugErr}\n`);
    if (opts.emitJson) {
      emitOutput(
        {
          conflicts: [],
          created: [],
          dry_run: opts.dryRun,
          error: slugErr,
          overwritten: [],
          skill_dir: toPosix(opts.target),
          slug: opts.name,
          status: "INVALID_SLUG",
          tier: opts.tier,
          unchanged: [],
        },
        true
      );
    }
    return EXIT_CONFLICT;
  }

  if (fs.existsSync(opts.target) && !fs.statSync(opts.target).isDirectory()) {
    process.stderr.write(`scaffold_skill.mjs: error: --target path exists and is not a directory: ${opts.target}\n`);
    return EXIT_CLI_ERROR;
  }

  const skillDir = path.join(opts.target, slug);
  const filePlan = buildFilePlan(slug, opts.tier, opts.withScripts, opts.withEvals);

  let result;
  let exitCode;
  try {
    ({ result, exitCode } = executeScaffold(skillDir, filePlan, opts.dryRun, opts.force));
  } catch (err) {
    process.stderr.write(`scaffold_skill.mjs: error: filesystem I/O failure: ${err.message}\n`);
    return EXIT_CLI_ERROR;
  }

  const status = exitCode === EXIT_CONFLICT ? "CONFLICT" : "OK";
  if (exitCode === EXIT_CONFLICT) {
    process.stderr.write(
      `scaffold_skill.mjs: conflict: existing file(s) differ without --force: ${result.conflicts.join(", ")}\n`
    );
  }

  emitOutput(
    {
      conflicts: result.conflicts,
      created: result.created,
      dry_run: opts.dryRun,
      overwritten: result.overwritten,
      skill_dir: toPosix(skillDir),
      slug,
      status,
      tier: opts.tier,
      unchanged: result.unchanged,
    },
    opts.emitJson
  );
  return exitCode;
}

process.exitCode = main(process.argv.slice(2));
