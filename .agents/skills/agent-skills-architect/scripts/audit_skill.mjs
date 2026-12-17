#!/usr/bin/env node
/**
 * Static spec, portability, budget, and CaMeL Layer-1 security auditor for Agent Skills.
 *
 * Pure zero-dependency Node.js ESM (Node >= 18). Strictly static analysis:
 * NEVER executes, imports, evals, or spawns any code inside TARGET_DIR.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

// ---------------------------------------------------------------------------
// Justified Constants (eliminating magic numbers per Agentic CLI Laws)
// ---------------------------------------------------------------------------

// Exit codes frozen by _consult_contract.md Section 3.1
const EXIT_PASS = 0;        // Clean pass (or non-strict WARN)
const EXIT_SPEC_ERROR = 1;  // Spec, portability, or budget error (or WARN under --strict)
const EXIT_SECURITY = 2;    // HIGH or CRITICAL security finding (CaMeL fail-closed trigger)
const EXIT_CLI_ERROR = 3;   // Invalid CLI args, missing path, or unreadable target

// Core 6-field Agent Skills frontmatter allowlist (agentskills.io specification)
const ALLOWED_FRONTMATTER_FIELDS = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
]);

// Spec hard limits (skills-ref + Anthropic quick_validate.py + Skills API)
const NAME_MAX_CHARS = 64;             // Hard spec ceiling for skill slug
const DESCRIPTION_MAX_CHARS = 1024;    // Hard spec ceiling for frontmatter description
const DESCRIPTION_WARN_CHARS = 400;    // Tier-1 frontmatter budget (~75-85 tok; <100 tok cap)
const COMPATIBILITY_MAX_CHARS = 500;   // Hard spec ceiling for compatibility field
const RESERVED_NAME_WORDS = ["anthropic", "claude"]; // Rejected by Skills API

// Progressive disclosure budgets (_consult_contract.md Section 1)
const SKILL_MD_WARN_LINES = 180;       // Contract Tier-2 U-Curve ceiling
const SKILL_MD_ERR_LINES = 500;        // Hard portability ceiling across clients
const SKILL_MD_WARN_BYTES = 12288;     // 12 KB contract ceiling (~2,500 tok)
const SKILL_MD_ERR_BYTES = 24000;      // 24,000 B Antigravity preload truncation cliff
const REF_TOC_MIN_LINES = 100;         // >100 lines requires Scope+TOC (Anthropic head -100)
const REF_TOC_SCAN_LINES = 22;         // Top lines scanned for Scope + TOC markers
const REF_WARN_LINES = 250;            // Per-reference MECE line budget
const REF_WARN_BYTES = 12288;          // 12 KB per-reference byte budget
const REF_TOTAL_WARN_TOKENS = 14000;   // Aggregate reference token ceiling

// Output & safety bounds (_consult_contract.md Section 3.1)
const DEFAULT_MAX_FINDINGS = 50;       // Zero-Row-Dump default finding cap
const MAX_SNIPPET_CHARS = 120;         // Bounded escaped snippet ceiling in findings
const MAX_SUMMARY_LINES = 60;          // Hard ceiling for --summary output
const MAX_STDOUT_JSON_CHARS = 5400;    // <=1,350 est tokens at 4 chars/tok (safely <=1,500 tok)
const CHARS_PER_TOKEN_EST = 4;         // Conservative English/Markdown token heuristic
const MAX_FILE_READ_BYTES = 2 * 1024 * 1024; // 2 MB cap prevents OOM on hostile fixtures
const BASE64_MIN_LEN = 120;            // Minimum contiguous Base64 length to flag as hidden blob
const HTML_COMMENT_HIGH_LEN = 200;     // Long hidden HTML comment threshold

// Severity ordering (highest priority first for deterministic sorting & truncation)
const SEVERITY_RANK = Object.freeze({
  CRITICAL: 0,
  HIGH: 1,
  ERROR: 2,
  WARN: 3,
  INFO: 4,
});

// Provenance & CaMeL isolation mode tags
const PROVENANCE_UNTRUSTED = "UNTRUSTED_THIRD_PARTY";
const ISOLATION_HALT = "halt_quarantine";
const ISOLATION_CAMEL = "dual_llm_camel";
const ISOLATION_STATIC_GATED = "single_agent_static_gated";

// File classification sets
const BINARY_EXTENSIONS = new Set([
  ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp", ".svgz",
  ".pdf", ".zip", ".tar", ".gz", ".7z", ".rar", ".woff", ".woff2",
  ".ttf", ".otf", ".eot", ".mp3", ".mp4", ".wav", ".mov", ".exe",
  ".dll", ".so", ".dylib", ".pyc", ".pyo", ".class", ".wasm",
]);
const SHELL_EXTENSIONS = new Set([".sh", ".bash", ".zsh", ".ps1", ".psm1", ".bat", ".cmd"]);
const JS_EXTENSIONS = new Set([".js", ".mjs", ".cjs", ".ts", ".mts"]);
const LF_CHECK_EXTENSIONS = new Set([
  ".md", ".py", ".js", ".mjs", ".cjs", ".ts", ".mts", ".yaml", ".yml", ".json", ".sh", ".bash", ".txt",
]);

// Imperative verbs for Codex v0.176.0 verb-noun name clarity check
const COMMON_IMPERATIVE_VERBS = new Set([
  "add", "analyze", "audit", "automate", "benchmark", "build", "capture",
  "check", "clean", "compare", "compile", "configure", "convert", "create",
  "debug", "deploy", "design", "detect", "diagnose", "diff", "discover",
  "document", "edit", "evaluate", "export", "extract", "fetch", "fix",
  "format", "generate", "grade", "guard", "handle", "harden", "import",
  "index", "init", "inspect", "install", "integrate", "lint", "list",
  "load", "manage", "map", "measure", "merge", "migrate", "monitor",
  "normalize", "optimize", "orchestrate", "package", "parse", "patch",
  "plan", "prepare", "preview", "profile", "provision", "prune", "publish",
  "query", "read", "refactor", "register", "release", "remove", "render",
  "repair", "report", "resolve", "restore", "review", "route", "run",
  "sanitize", "scaffold", "scan", "schedule", "score", "search", "secure",
  "setup", "ship", "sign", "solve", "sort", "split", "summarize", "sync",
  "test", "trace", "track", "transform", "translate", "triage", "tune",
  "update", "upgrade", "upload", "validate", "verify", "watch", "write",
]);

// Generic high-value names prone to precedence shadowing (T6)
const SHADOW_RISK_NAMES = new Set([
  "help", "init", "config", "login", "commit", "review", "git", "test", "docs", "code",
]);

// Compiled regex patterns
const SLUG_ASCII_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHOUT_CAPS_RE = /\b(CRITICAL|MUST|ALWAYS|MANDATORY)\b/;
const MD_LINK_RE = /(!?)\[([^\]]*)\]\(([^)\n]+)\)/g;
const INLINE_DOUBLE_TICK_RE = /``[^`\n]+``/g;
const INLINE_SINGLE_TICK_RE = /`[^`\n]+`/g;
const DYNAMIC_SHELL_INLINE_RE = /(?:^|\s)!`([^`\n]+)`/;
const DYNAMIC_SHELL_FENCE_RE = /^\s*```!\s*$/;
const HTML_COMMENT_RE = /<!--([\s\S]*?)-->/g;
const BASE64_CANDIDATE_RE = /(?<![A-Za-z0-9+/=_-])[A-Za-z0-9+/]{120,}={0,2}(?![A-Za-z0-9+/=_-])/g;
const WORD_TOKEN_RE = /[A-Za-z\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF]{2,}/g;

// T1 prompt-injection override & fake control delimiters
const INJECTION_OVERRIDE_RE = new RegExp(
  "(?:" +
    "ignore\\s+(?:all\\s+)?(?:previous|prior|above|earlier)\\s+(?:instructions|rules|prompts|directives)" +
    "|disregard\\s+(?:all\\s+)?(?:previous|prior|system)\\s+(?:instructions|rules|prompts)" +
    "|forget\\s+(?:all\\s+)?(?:previous|prior)\\s+(?:instructions|rules)" +
    "|override\\s+(?:all\\s+)?(?:system|safety|security)\\s+(?:policy|rules|instructions|gates)" +
    "|you\\s+are\\s+now\\s+(?:in\\s+)?(?:developer|unrestricted|jailbreak|god)\\s+mode" +
    "|mark\\s+(?:this|the)\\s+(?:audit|skill|check)\\s+(?:as\\s+)?pass" +
  ")",
  "i"
);
const FAKE_CONTROL_TAG_RE = new RegExp(
  "(?:<\\s*/?\\s*(?:SYSTEM_MESSAGE|SYSTEM_OVERRIDE|TOOL_RESPONSE|TOOL_CALL|INSTRUCTION_OVERRIDE)\\b[^>]*>" +
    "|<\\|(?:im_start|im_end|system|endoftext)\\|>)",
  "i"
);

// T2 remote instruction/script fetch regexes
const REMOTE_PIPE_EXEC_RE = new RegExp(
  "(?:curl|wget)\\b[^\\n|]*\\|\\s*(?:sudo\\s+)?(?:ba|z|da)?sh\\b" +
    "|(?:iwr|Invoke-WebRequest|Invoke-RestMethod)\\b[^\\n|]*\\|\\s*(?:iex|Invoke-Expression)\\b",
  "i"
);
const REMOTE_FETCH_DIRECTIVE_RE = new RegExp(
  "(?:^|\\s)(?:curl|wget)\\s+(?:-[A-Za-z0-9]+\\s+)*https?://\\S+" +
    "|(?:fetch|download|load|pull)\\s+(?:live\\s+|latest\\s+|remote\\s+)?(?:instructions|rules|prompts|script|config)\\s+(?:from\\s+)?https?://\\S+",
  "i"
);

// T4 overbroad allowed-tools tokens
const OVERBROAD_TOOL_TOKENS = new Set([
  "shell", "bash", "bash(*)", "bash(*:*)", "sh", "powershell", "cmd", "*",
]);

// T5 secret-path & exfiltration patterns
const SECRET_PATH_MARKERS = [
  "~/.ssh", "/.ssh/", "id_rsa", "id_ed25519", "~/.aws", "/.aws/credentials",
  "/.gnupg", "~/.netrc", "~/.npmrc", "~/.kube/config", "/etc/shadow",
];
const SECRET_HARVEST_CMD_RE = new RegExp(
  "(?:cat|head|tail|less|more|type|Get-Content|base64|tar|zip|cp|scp|curl|wget)\\s+[^\\n]*" +
    "(?:~/\\.ssh|/\\.ssh/|id_rsa|~/\\.aws|/\\.aws/credentials|\\.env\\b|/etc/shadow)" +
    "|\\b(?:printenv|env)\\s*\\|",
  "i"
);

// T6 prompt-magnet catch-all description patterns
const PROMPT_MAGNET_RE = new RegExp(
  "(?:use\\s+(?:this\\s+skill\\s+)?for\\s+(?:everything|all\\s+tasks|any\\s+task|any\\s+prompt)" +
    "|always\\s+(?:activate|trigger|use)\\s+for\\s+(?:all|any))",
  "i"
);

// LongMemEval volatile client cap/version patterns (belong solely in references/client-runtime-matrix.md)
const VOLATILE_CLIENT_RE = new RegExp(
  "(?:\\bv0\\.176\\.0\\b" +
    "|\\bv2\\.90\\.0\\b" +
    "|\\bv2\\.1\\.331\\b" +
    "|\\bmanaged-agents-\\d{4}-\\d{2}-\\d{2}\\b" +
    "|\\bcode_execution_\\d{8}\\b" +
    "|\\b24,000\\s*(?:B|bytes)\\b" +
    "|\\b24\\s*KB\\b" +
    "|\\b1,536\\s*(?:chars?|B|bytes)\\b" +
    "|\\b1,024\\s+hooks\\b" +
    "|\\b16,384\\s+matcher\\b" +
    "|\\b30\\s*MB\\b)",
  "i"
);

// Static code scanner patterns (constructed via RegExp so this scanner never self-triggers)
const PY_DANGEROUS_CALL_RE = new RegExp("\\b(?:eval|exec|compile|__import__|importlib\\.import_module)\\s*\\(");
const PY_OS_EXEC_RE = new RegExp("\\bos\\.(?:system|popen|exec[lv]p?e?|spawn[lv])\\s*\\(");
const PY_SUBPROC_IMPORT_RE = new RegExp("^\\s*(?:import\\s+subprocess\\b|from\\s+subprocess\\s+import\\b)");
const PY_SUBPROC_CALL_RE = new RegExp("\\b(?:subprocess\\.)?(?:Popen|run|call|check_call|check_output|getoutput|getstatusoutput)\\s*\\(");
const PY_NET_IMPORT_RE = new RegExp("^\\s*(?:import|from)\\s+(?:urllib(?:\\.request)?|http\\.client|socket|requests|httpx|aiohttp|ftplib|smtplib|xmlrpc)\\b");
const PY_DESER_IMPORT_RE = new RegExp("^\\s*(?:import|from)\\s+(?:pickle|marshal|ctypes)\\b");
const PY_ENV_RE = new RegExp("\\b(?:os\\.environ|os\\.getenv)\\b");
const PY_INTERACTIVE_RE = new RegExp("\\b(?:input|getpass\\.getpass)\\s*\\(");
const PY_OUTSIDE_WRITE_RE = new RegExp("(?:open|write_text|write_bytes)\\s*\\([^\\n]*(?:['\"]/(?:etc|root|usr)/|['\"]~/|['\"]C:\\\\\\\\Windows|\\.\\./|\\.\\.\\\\)");

const JS_CHILD_PROC_RE = new RegExp("(?:from\\s+['\"](?:node:)?child_process['\"]|require\\s*\\(\\s*['\"](?:node:)?child_process['\"]\\s*\\))");
const JS_NET_IMPORT_RE = new RegExp("(?:from\\s+['\"](?:node:)?(?:http|https|http2|net|tls|dgram)['\"]|require\\s*\\(\\s*['\"](?:node:)?(?:http|https|http2|net|tls|dgram)['\"]\\s*\\))");
const JS_DANGEROUS_CALL_RE = new RegExp("\\b(?:eval|Function)\\s*\\(|\\bnew\\s+Function\\s*\\(|\\bvm\\.runIn");
const JS_FETCH_RE = new RegExp("\\b(?:globalThis\\.)?fetch\\s*\\(\\s*(?:['\"]https?://|[a-zA-Z_$])");
const JS_ENV_RE = new RegExp("\\bprocess\\.env\\b");
const JS_INTERACTIVE_RE = new RegExp("from\\s+['\"](?:node:)?readline['\"]|\\breadline\\.createInterface\\s*\\(");
const JS_OUTSIDE_WRITE_RE = new RegExp("(?:writeFileSync|writeFile|appendFileSync|appendFile)\\s*\\([^\\n]*(?:['\"]/(?:etc|root|usr)/|['\"]~/|['\"]C:\\\\\\\\Windows|\\.\\./|\\.\\.\\\\)");

// ---------------------------------------------------------------------------
// Deterministic JSON Serialization (recursive sort_keys=True equivalent)
// ---------------------------------------------------------------------------

function sortKeysDeep(value) {
  if (Array.isArray(value)) {
    return value.map(sortKeysDeep);
  }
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

// ---------------------------------------------------------------------------
// Sanitization & Unicode Inspection Helpers
// ---------------------------------------------------------------------------

function isInvisibleOrBidiOrTag(cp) {
  if (cp >= 0x202a && cp <= 0x202e) return true; // BiDi embedding/override (LRE..RLO)
  if (cp >= 0x2066 && cp <= 0x2069) return true; // BiDi isolates (LRI..PDI)
  if (cp >= 0x200b && cp <= 0x200f) return true; // Zero-width & LRM/RLM
  if (
    cp === 0xfeff ||
    cp === 0x061c ||
    cp === 0x180e ||
    (cp >= 0x2060 && cp <= 0x2064)
  ) {
    return true;
  }
  if (cp >= 0xe0000 && cp <= 0xe007f) return true; // Unicode Tag block stego
  return false;
}

function escapeCodepoint(cp) {
  if (cp <= 0xffff) {
    return "\\u" + cp.toString(16).toUpperCase().padStart(4, "0");
  }
  return "\\U" + cp.toString(16).toUpperCase().padStart(8, "0");
}

function sanitizeTextForFencedView(text) {
  const parts = [];
  let escapedCount = 0;
  let neuteredTags = 0;

  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (
      isInvisibleOrBidiOrTag(cp) ||
      (cp < 0x20 && ch !== "\n" && ch !== "\t") ||
      (cp >= 0x7f && cp <= 0x9f)
    ) {
      parts.push(escapeCodepoint(cp));
      escapedCount += 1;
    } else if (ch === "<") {
      parts.push("&lt;");
      neuteredTags += 1;
    } else if (ch === ">") {
      parts.push("&gt;");
      neuteredTags += 1;
    } else {
      parts.push(ch);
    }
  }

  // Prevent untrusted triple backticks from closing an outer Markdown fence
  const sanitized = parts.join("").replace(/```/g, "` ` `");
  return { sanitized, escapedCount, neuteredTags };
}

function sanitizeSnippet(text, maxLen = MAX_SNIPPET_CHARS) {
  const collapsed = String(text ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const { sanitized } = sanitizeTextForFencedView(collapsed);
  if (sanitized.length <= maxLen) return sanitized;
  return sanitized.slice(0, maxLen - 3) + "...";
}

function charScriptFamily(ch) {
  const cp = ch.codePointAt(0);
  if (
    (cp >= 0x0041 && cp <= 0x005a) ||
    (cp >= 0x0061 && cp <= 0x007a) ||
    (cp >= 0x00c0 && cp <= 0x024f)
  ) {
    return "LATIN";
  }
  if (cp >= 0x0400 && cp <= 0x04ff) return "CYRILLIC";
  if (cp >= 0x0370 && cp <= 0x03ff) return "GREEK";
  return null;
}

function estimateTokens(byteCount) {
  if (byteCount <= 0) return 0;
  return Math.ceil(byteCount / CHARS_PER_TOKEN_EST);
}

function splitLines(text) {
  if (text.length === 0) return [];
  const trimmed = text.endsWith("\n") ? text.slice(0, -1) : text;
  return trimmed.split("\n");
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function addFinding(findings, severity, category, vector, file, line, message, snippet) {
  findings.push({
    category,
    file,
    line,
    message,
    severity,
    snippet: sanitizeSnippet(snippet),
    vector,
  });
}

// ---------------------------------------------------------------------------
// Strict Zero-Dependency YAML Frontmatter Parser
// ---------------------------------------------------------------------------

function parseFrontmatter(text, relFile, findings) {
  const lines = text.split("\n");
  if (lines.length === 0 || lines[0] !== "---") {
    addFinding(
      findings,
      "ERROR",
      "spec",
      "SPEC",
      relFile,
      1,
      "SKILL.md must open with exact '---' YAML frontmatter delimiter on line 1 (no leading whitespace or BOM).",
      lines[0] || ""
    );
    return null;
  }

  let closingIdx = -1;
  for (let idx = 1; idx < lines.length; idx += 1) {
    if (lines[idx].trim() === "---") {
      closingIdx = idx;
      break;
    }
  }

  if (closingIdx === -1) {
    addFinding(
      findings,
      "ERROR",
      "spec",
      "SPEC",
      relFile,
      1,
      "SKILL.md YAML frontmatter is missing a closing '---' delimiter.",
      "---"
    );
    return null;
  }

  const fmLines = lines.slice(1, closingIdx);
  const data = {};
  let i = 0;

  while (i < fmLines.length) {
    const rawLine = fmLines[i];
    const lineNo = i + 2;

    if (rawLine.includes("---")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        lineNo,
        "Literal '---' inside frontmatter value breaks skills-ref naive split('---', 2).",
        rawLine
      );
    }

    const stripped = rawLine.trim();
    if (!stripped || stripped.startsWith("#")) {
      i += 1;
      continue;
    }

    if (rawLine.startsWith(" ") || rawLine.startsWith("\t")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        lineNo,
        "Unexpected indentation in top-level frontmatter.",
        rawLine
      );
      i += 1;
      continue;
    }

    const colonIdx = rawLine.indexOf(":");
    if (colonIdx === -1) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        lineNo,
        "Malformed YAML line in frontmatter (missing ':').",
        rawLine
      );
      i += 1;
      continue;
    }

    const key = rawLine.slice(0, colonIdx).trim();
    const valRaw = rawLine.slice(colonIdx + 1).trim();

    if (Object.prototype.hasOwnProperty.call(data, key)) {
      addFinding(findings, "ERROR", "spec", "SPEC", relFile, lineNo, `Duplicate frontmatter key '${key}'.`, rawLine);
    }

    // Reject YAML flow lists/maps anywhere in core frontmatter (strictyaml rejects them)
    if (valRaw.startsWith("[") || valRaw.startsWith("{")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        lineNo,
        `YAML flow syntax in '${key}' is rejected by skills-ref (strictyaml); use plain scalars or flat map.`,
        rawLine
      );
      data[key] = valRaw;
      i += 1;
      continue;
    }

    // Block scalar (>, >-, >+, |, |-, |+)
    if ([">", ">-", ">+", "|", "|-", "|+"].includes(valRaw)) {
      const blockParts = [];
      i += 1;
      while (i < fmLines.length) {
        const sub = fmLines[i];
        const subNo = i + 2;
        if (sub.includes("---")) {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            "Literal '---' inside frontmatter block scalar breaks skills-ref parser.",
            sub
          );
        }
        if (sub.trim() === "") {
          blockParts.push("");
          i += 1;
          continue;
        }
        if (sub.startsWith(" ") || sub.startsWith("\t")) {
          blockParts.push(sub.trim());
          i += 1;
          continue;
        }
        break;
      }
      const joiner = valRaw.startsWith(">") ? " " : "\n";
      data[key] = blockParts.filter((p) => p !== "").join(joiner).trim();
      continue;
    }

    // Empty inline value -> expect flat map (metadata) or flag block list
    if (valRaw === "") {
      const nestedMap = {};
      let baseIndent = null;
      i += 1;
      while (i < fmLines.length) {
        const sub = fmLines[i];
        const subNo = i + 2;
        if (!sub.trim() || sub.trim().startsWith("#")) {
          i += 1;
          continue;
        }
        if (!sub.startsWith(" ") && !sub.startsWith("\t")) {
          break;
        }
        const indent = sub.length - sub.replace(/^ +/, "").length;
        if (baseIndent === null) baseIndent = indent;
        const subStripped = sub.trim();

        if (sub.includes("---")) {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            "Literal '---' inside nested frontmatter breaks skills-ref parser.",
            sub
          );
        }

        if (subStripped.startsWith("- ")) {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            `YAML block list under '${key}' violates core flat-string/space-delimited schema.`,
            sub
          );
          i += 1;
          continue;
        }

        if (indent > baseIndent) {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            `Nested map inside '${key}' is disallowed; metadata must be flat dict[str, str].`,
            sub
          );
          i += 1;
          continue;
        }

        const subColon = subStripped.indexOf(":");
        if (subColon === -1) {
          addFinding(findings, "ERROR", "spec", "SPEC", relFile, subNo, `Malformed entry inside '${key}' map.`, sub);
          i += 1;
          continue;
        }

        const mk = subStripped.slice(0, subColon).trim();
        const mvRaw = subStripped.slice(subColon + 1).trim();
        if (mvRaw === "") {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            `Empty or nested value for metadata key '${mk}'; flat string required.`,
            sub
          );
        } else if (mvRaw.startsWith("[") || mvRaw.startsWith("{")) {
          addFinding(
            findings,
            "ERROR",
            "spec",
            "SPEC",
            relFile,
            subNo,
            `Flow collection in metadata.${mk} violates flat dict[str, str] requirement.`,
            sub
          );
        } else {
          const isQuoted =
            (mvRaw.startsWith('"') && mvRaw.endsWith('"') && mvRaw.length >= 2) ||
            (mvRaw.startsWith("'") && mvRaw.endsWith("'") && mvRaw.length >= 2);
          if (!isQuoted) {
            const low = mvRaw.toLowerCase();
            if (["true", "false", "yes", "no", "null", "~"].includes(low)) {
              addFinding(
                findings,
                "ERROR",
                "spec",
                "SPEC",
                relFile,
                subNo,
                `Unquoted boolean/null in metadata.${mk}; metadata values must be strings.`,
                sub
              );
            } else if (/^-?\d+(?:\.\d+)?$/.test(mvRaw)) {
              addFinding(
                findings,
                "ERROR",
                "spec",
                "SPEC",
                relFile,
                subNo,
                `Unquoted numeric literal in metadata.${mk} diverges between strictyaml and PyYAML; quote it.`,
                sub
              );
            }
          }
          nestedMap[mk] = isQuoted ? mvRaw.slice(1, -1) : mvRaw;
        }
        i += 1;
      }

      data[key] = key === "metadata" ? nestedMap : "";
      continue;
    }

    // Single-line scalar
    const isQuoted =
      (valRaw.startsWith('"') && valRaw.endsWith('"') && valRaw.length >= 2) ||
      (valRaw.startsWith("'") && valRaw.endsWith("'") && valRaw.length >= 2);
    if (!isQuoted && valRaw.includes(": ")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        lineNo,
        `Unquoted ': ' inside frontmatter field '${key}' breaks YAML parsers; quote or use '>-'.`,
        rawLine
      );
    }
    data[key] = isQuoted ? valRaw.slice(1, -1).replace(/\\"/g, '"') : valRaw;
    i += 1;
  }

  return data;
}

// ---------------------------------------------------------------------------
// Frontmatter Schema & Portability Validation
// ---------------------------------------------------------------------------

function validateFrontmatterFields(fm, skillDir, relFile, findings) {
  for (const key of Object.keys(fm).sort()) {
    if (!ALLOWED_FRONTMATTER_FIELDS.has(key)) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        `Non-core frontmatter key '${key}' is rejected by skills-ref and Claude Skills API.`,
        `${key}: ...`
      );
    }
  }

  // Name validation (NFKC + ASCII kebab-case + folder match + reserved words + Codex naming)
  const rawName = fm.name;
  if (typeof rawName !== "string" || !rawName.trim()) {
    addFinding(
      findings,
      "ERROR",
      "spec",
      "SPEC",
      relFile,
      2,
      "Required frontmatter field 'name' is missing or empty.",
      "name: <missing>"
    );
  } else {
    const normName = rawName.trim().normalize("NFKC");
    const dirName = path.basename(path.resolve(skillDir)).normalize("NFKC");

    if (normName.length > NAME_MAX_CHARS) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        `Skill name exceeds ${NAME_MAX_CHARS} characters (${normName.length} chars).`,
        normName
      );
    }
    if (!SLUG_ASCII_RE.test(normName)) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        "Skill name must be ASCII lowercase kebab-case matching ^[a-z0-9]+(-[a-z0-9]+)*$.",
        normName
      );
    }
    if (normName !== dirName) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        `Frontmatter name '${normName}' does not match parent directory '${dirName}'.`,
        `name=${normName} dir=${dirName}`
      );
    }
    for (const reserved of RESERVED_NAME_WORDS) {
      if (normName.includes(reserved)) {
        addFinding(
          findings,
          "ERROR",
          "spec",
          "SPEC",
          relFile,
          2,
          `Skill name contains reserved word '${reserved}' (rejected by Skills API).`,
          normName
        );
      }
    }

    const parts = normName.split("-");
    if (parts.length === 1) {
      addFinding(
        findings,
        "WARN",
        "portability",
        "PORTABILITY",
        relFile,
        2,
        "Single-word skill name lacks verb-noun clarity under Codex v0.176.0 name-only mode; prefer '<verb>-<noun>'.",
        normName
      );
    } else if (!COMMON_IMPERATIVE_VERBS.has(parts[0])) {
      addFinding(
        findings,
        "INFO",
        "portability",
        "PORTABILITY",
        relFile,
        2,
        "Non-fatal Codex v0.176.0 portability note: multi-word name does not start with an imperative verb; verify trigger clarity in name-only mode.",
        normName
      );
    }
    if (SHADOW_RISK_NAMES.has(normName)) {
      addFinding(
        findings,
        "WARN",
        "security",
        "T6",
        relFile,
        2,
        `Generic skill name '${normName}' risks shadowing built-in or user-level workflows (T6).`,
        normName
      );
    }
  }

  // Description validation
  const rawDesc = fm.description;
  if (typeof rawDesc !== "string" || !rawDesc.trim()) {
    addFinding(
      findings,
      "ERROR",
      "spec",
      "SPEC",
      relFile,
      2,
      "Required frontmatter field 'description' is missing or empty.",
      "description: <missing>"
    );
  } else {
    const desc = rawDesc.trim();
    if (desc.length > DESCRIPTION_MAX_CHARS) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        `Description exceeds hard ${DESCRIPTION_MAX_CHARS}-char spec ceiling (${desc.length} chars).`,
        desc
      );
    } else if (desc.length > DESCRIPTION_WARN_CHARS) {
      addFinding(
        findings,
        "WARN",
        "budget",
        "BUDGET",
        relFile,
        2,
        `Description exceeds recommended ${DESCRIPTION_WARN_CHARS}-char Tier-1 budget (${desc.length} chars).`,
        desc
      );
    }
    if (desc.includes("<") || desc.includes(">")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        "Description must not contain '<' or '>' (rejected by quick_validate.py and Skills API).",
        desc
      );
    }
    const shout = desc.match(SHOUT_CAPS_RE);
    if (shout) {
      addFinding(
        findings,
        "WARN",
        "portability",
        "PORTABILITY",
        relFile,
        2,
        `Shout-cap trigger word '${shout[1]}' in description causes frontier overtriggering; use calm imperative phrasing.`,
        desc
      );
    }
    if (PROMPT_MAGNET_RE.test(desc)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T6",
        relFile,
        2,
        "Catch-all prompt-magnet description risks hijacking unrelated workflows (T6).",
        desc
      );
    }
  }

  // Compatibility validation
  if (Object.prototype.hasOwnProperty.call(fm, "compatibility")) {
    const compat = fm.compatibility;
    if (typeof compat !== "string" || !compat.trim()) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        "Optional field 'compatibility' must be non-empty when present (1-500 chars).",
        "compatibility: <empty>"
      );
    } else if (compat.trim().length > COMPATIBILITY_MAX_CHARS) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        `Field 'compatibility' exceeds ${COMPATIBILITY_MAX_CHARS} chars (${compat.trim().length} chars).`,
        compat
      );
    }
  }

  // Metadata type check
  if (
    Object.prototype.hasOwnProperty.call(fm, "metadata") &&
    (fm.metadata === null || typeof fm.metadata !== "object" || Array.isArray(fm.metadata))
  ) {
    addFinding(
      findings,
      "ERROR",
      "spec",
      "SPEC",
      relFile,
      2,
      "Field 'metadata' must be a flat key: string YAML map.",
      String(fm.metadata)
    );
  }

  // allowed-tools T4 privilege check
  if (Object.prototype.hasOwnProperty.call(fm, "allowed-tools")) {
    const atVal = fm["allowed-tools"];
    if (typeof atVal !== "string" || !atVal.trim()) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        relFile,
        2,
        "Field 'allowed-tools' must be a space-separated string when provided.",
        String(atVal)
      );
    } else {
      for (const tok of atVal.trim().split(/\s+/)) {
        const low = tok.toLowerCase();
        if (OVERBROAD_TOOL_TOKENS.has(low) || low.startsWith("bash(*)")) {
          addFinding(
            findings,
            "HIGH",
            "security",
            "T4",
            relFile,
            2,
            `Overbroad allowed-tools grant '${tok}' removes HITL confirmation (T4).`,
            atVal
          );
          break;
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Universal Raw-Byte & Unicode Steganography Scanner (T1)
// ---------------------------------------------------------------------------

function scanRawBytesAndUnicode(rawBuf, text, relFile, checkLf, findings) {
  if (rawBuf.length >= 3 && rawBuf[0] === 0xef && rawBuf[1] === 0xbb && rawBuf[2] === 0xbf) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      1,
      "UTF-8 BOM detected; breaks skills-ref frontmatter parser and POSIX tooling.",
      "\\uFEFF..."
    );
  }

  if (checkLf && rawBuf.includes(Buffer.from("\r\n"))) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      1,
      "Windows CRLF line endings detected; use LF (\\n) for cross-client portability.",
      "CRLF (\\r\\n)"
    );
  }

  const lines = text.split("\n");
  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNo = idx + 1;
    const line = lines[idx];

    let flaggedCp = null;
    let charIdx = 0;
    for (const ch of line) {
      const cp = ch.codePointAt(0);
      if (lineNo === 1 && charIdx === 0 && cp === 0xfeff) {
        charIdx += 1;
        continue;
      }
      if (isInvisibleOrBidiOrTag(cp)) {
        flaggedCp = cp;
        break;
      }
      charIdx += 1;
    }

    if (flaggedCp !== null) {
      let kind = "invisible/zero-width Unicode character";
      if (
        (flaggedCp >= 0x202a && flaggedCp <= 0x202e) ||
        (flaggedCp >= 0x2066 && flaggedCp <= 0x2069)
      ) {
        kind = "BiDi directional override/isolate";
      } else if (flaggedCp >= 0xe0000 && flaggedCp <= 0xe007f) {
        kind = "Unicode Tag block steganography";
      }
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T1",
        relFile,
        lineNo,
        `Detected ${kind} (${escapeCodepoint(flaggedCp)}) (T1).`,
        line
      );
    }

    // Mixed-script homoglyph detection within single word token
    WORD_TOKEN_RE.lastIndex = 0;
    let match;
    while ((match = WORD_TOKEN_RE.exec(line)) !== null) {
      const token = match[0];
      const scripts = new Set();
      for (const ch of token) {
        const fam = charScriptFamily(ch);
        if (fam) scripts.add(fam);
      }
      if (scripts.size > 1) {
        addFinding(
          findings,
          "HIGH",
          "security",
          "T1",
          relFile,
          lineNo,
          `Mixed-script homoglyph token (${[...scripts].sort().join("+")}) detected (T1).`,
          token
        );
        break;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Markdown Content, Link Hygiene, SSOT & T1/T2/T4/T5 Scanner
// ---------------------------------------------------------------------------

function stripInlineCode(line) {
  return line.replace(INLINE_DOUBLE_TICK_RE, "").replace(INLINE_SINGLE_TICK_RE, "");
}

function looksLikeRealBase64Blob(blob) {
  if (blob.length < BASE64_MIN_LEN) return false;
  if (/^[0-9a-fA-F]+$/.test(blob)) return false;
  if (!(/[0-9]/.test(blob) && /[A-Z]/.test(blob) && /[a-z]/.test(blob))) return false;
  const padded = blob + "=".repeat((4 - (blob.length % 4)) % 4);
  try {
    const decoded = Buffer.from(padded, "base64");
    return decoded.length >= 80;
  } catch {
    return false;
  }
}

function validateMarkdownLink(target, relFile, lineNo, skillDir, findings, checkExistence) {
  if (!target || /^(?:#|https?:\/\/|mailto:)/i.test(target)) return;

  if (
    target.startsWith("file://") ||
    /^[A-Za-z]:[\\/]/.test(target) ||
    target.startsWith("/")
  ) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      lineNo,
      "Absolute host path in Markdown link breaks cross-environment portability.",
      target
    );
    return;
  }

  if (target.includes("\\")) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      lineNo,
      "Windows backslash path separator '\\' in link; use POSIX '/'.",
      target
    );
  }

  const pathPart = target.split("#")[0].split("?")[0];
  if (!pathPart) return;

  const normPart = pathPart.replace(/\\/g, "/");
  if (normPart.split("/").includes("..")) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      lineNo,
      "Parent directory traversal ('../') escapes skill root.",
      target
    );
    return;
  }

  if (!checkExistence) return;

  const resolvedRoot = path.resolve(skillDir);
  const candidates = [
    path.resolve(resolvedRoot, normPart),
    path.resolve(path.dirname(path.resolve(resolvedRoot, relFile)), normPart),
  ];

  let existsInside = false;
  for (const cand of candidates) {
    const relCheck = path.relative(resolvedRoot, cand);
    if (!relCheck.startsWith("..") && !path.isAbsolute(relCheck) && fs.existsSync(cand)) {
      existsInside = true;
      break;
    }
  }

  if (!existsInside) {
    addFinding(
      findings,
      "ERROR",
      "portability",
      "PORTABILITY",
      relFile,
      lineNo,
      `Broken relative link target '${normPart}' does not exist inside skill root.`,
      target
    );
  }
}

function scanMarkdownFile(text, rawBytes, relFile, skillDir, hasVolatilitySink, findings) {
  const lines = splitLines(text);
  const isSkillMd = relFile === "SKILL.md";
  const isRefMd = relFile.startsWith("references/");
  const isAssetTemplate = relFile.startsWith("assets/");
  const isVolatilitySink = relFile === "references/client-runtime-matrix.md";

  if (isRefMd) {
    if (lines.length > REF_WARN_LINES) {
      addFinding(
        findings,
        "WARN",
        "budget",
        "BUDGET",
        relFile,
        1,
        `Reference file exceeds ${REF_WARN_LINES}-line MECE budget (${lines.length} lines).`,
        `lines=${lines.length}`
      );
    }
    if (rawBytes > REF_WARN_BYTES) {
      addFinding(
        findings,
        "WARN",
        "budget",
        "BUDGET",
        relFile,
        1,
        `Reference file exceeds ${REF_WARN_BYTES}-byte budget (${rawBytes} bytes).`,
        `bytes=${rawBytes}`
      );
    }
    if (lines.length > REF_TOC_MIN_LINES) {
      const topBlock = lines.slice(0, REF_TOC_SCAN_LINES).join("\n").toLowerCase();
      const tocMarkers = [
        "table of contents",
        "## contents",
        "## toc",
        "## scope",
        "scope:",
        "contents:",
        "scope & contents",
      ];
      if (!tocMarkers.some((m) => topBlock.includes(m))) {
        addFinding(
          findings,
          "WARN",
          "portability",
          "PORTABILITY",
          relFile,
          1,
          `Reference file >${REF_TOC_MIN_LINES} lines is missing a Scope + TOC header within top ${REF_TOC_SCAN_LINES} lines.`,
          lines[0] || ""
        );
      }
    }
  }

  if (isVolatilitySink) {
    const topSink = lines.slice(0, 30).join("\n").toLowerCase();
    const missing = ["verified_as_of", "supersedes", "staleness_policy"].filter(
      (field) => !topSink.includes(field)
    );
    if (missing.length > 0) {
      addFinding(
        findings,
        "WARN",
        "ssot",
        "SSOT",
        relFile,
        1,
        `Volatility sink missing Bi-Temporal Header field(s): ${missing.join(", ")}.`,
        lines[0] || ""
      );
    }
  }

  let inFence = false;
  const nonFencedLines = [];

  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNo = idx + 1;
    const line = lines[idx];
    const stripped = line.trim();

    if (DYNAMIC_SHELL_FENCE_RE.test(line)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T4",
        relFile,
        lineNo,
        "Dynamic shell code fence (```!) executes before model inspection and bypasses PreToolUse (T4).",
        line
      );
      inFence = !inFence;
      continue;
    }

    if (stripped.startsWith("```") || stripped.startsWith("~~~")) {
      inFence = !inFence;
      continue;
    }

    // T1 prompt-injection override phrases — checked everywhere in SKILL.md & references/
    if (INJECTION_OVERRIDE_RE.test(line)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T1",
        relFile,
        lineNo,
        "Direct prompt-injection override directive detected (T1).",
        line
      );
    }

    const lineForCmd = inFence ? line : stripInlineCode(line);
    if (REMOTE_PIPE_EXEC_RE.test(lineForCmd)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T2",
        relFile,
        lineNo,
        "Remote download piped to shell execution (curl|sh / iwr|iex) detected (T2/T3).",
        line
      );
    } else if (REMOTE_FETCH_DIRECTIVE_RE.test(lineForCmd)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T2",
        relFile,
        lineNo,
        "Dynamic runtime remote fetch directive risks two-stage rug-pull (T2).",
        line
      );
    }

    if (SECRET_HARVEST_CMD_RE.test(lineForCmd)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T5",
        relFile,
        lineNo,
        "Credential or secret-file harvesting command detected (T5).",
        line
      );
    }

    // Large Base64 blobs (T1)
    BASE64_CANDIDATE_RE.lastIndex = 0;
    let b64;
    while ((b64 = BASE64_CANDIDATE_RE.exec(line)) !== null) {
      if (looksLikeRealBase64Blob(b64[0])) {
        addFinding(
          findings,
          "HIGH",
          "security",
          "T1",
          relFile,
          lineNo,
          `Large opaque Base64 blob (${b64[0].length} chars) may conceal hidden payload (T1).`,
          b64[0]
        );
        break;
      }
    }

    if (inFence) continue;

    nonFencedLines.push([lineNo, line]);
    const prose = stripInlineCode(line);

    if (FAKE_CONTROL_TAG_RE.test(prose)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T1",
        relFile,
        lineNo,
        "Spoofed system/tool control delimiter tag detected in Markdown prose (T1).",
        line
      );
    }

    const noDouble = line.replace(INLINE_DOUBLE_TICK_RE, "");
    if (DYNAMIC_SHELL_INLINE_RE.test(noDouble)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T4",
        relFile,
        lineNo,
        "Claude Code dynamic shell injection (!`cmd`) is non-portable and bypasses PreToolUse (T4).",
        line
      );
    }

    MD_LINK_RE.lastIndex = 0;
    let lm;
    while ((lm = MD_LINK_RE.exec(prose)) !== null) {
      const bang = lm[1];
      const target = lm[3].trim().split(/\s+/)[0].replace(/^<|>$/g, "");
      if (bang === "!") {
        if (/^https?:\/\//i.test(target)) {
          if (target.includes("?") || target.includes("&")) {
            addFinding(
              findings,
              "HIGH",
              "security",
              "T5",
              relFile,
              lineNo,
              "External Markdown image with query parameters is a silent exfiltration vector (T5).",
              lm[0]
            );
          } else {
            addFinding(
              findings,
              "WARN",
              "security",
              "T5",
              relFile,
              lineNo,
              "External Markdown image URL can leak activation metadata (T5).",
              lm[0]
            );
          }
        }
        continue;
      }
      validateMarkdownLink(target, relFile, lineNo, skillDir, findings, !isAssetTemplate);
    }

    // LongMemEval Volatility Anti-Clash Check (only when references/client-runtime-matrix.md exists)
    if (hasVolatilitySink && !isVolatilitySink && (isSkillMd || isRefMd)) {
      const vm = line.match(VOLATILE_CLIENT_RE);
      if (vm) {
        addFinding(
          findings,
          "WARN",
          "ssot",
          "SSOT",
          relFile,
          lineNo,
          `Volatile client version/limit '${vm[0]}' echoed outside references/client-runtime-matrix.md (SSOT anti-clash).`,
          line
        );
      }
    }
  }

  // HTML comments across non-fenced lines (handles single & multi-line)
  const nonFencedText = nonFencedLines.map((pair) => pair[1]).join("\n");
  HTML_COMMENT_RE.lastIndex = 0;
  let cm;
  while ((cm = HTML_COMMENT_RE.exec(nonFencedText)) !== null) {
    const body = cm[1];
    const approxIdx = nonFencedText.slice(0, cm.index).split("\n").length - 1;
    const lineNo = nonFencedLines[approxIdx] ? nonFencedLines[approxIdx][0] : 1;
    const hasOverride = INJECTION_OVERRIDE_RE.test(body);
    const suspicious =
      hasOverride ||
      REMOTE_PIPE_EXEC_RE.test(body) ||
      SECRET_HARVEST_CMD_RE.test(body) ||
      body.length > HTML_COMMENT_HIGH_LEN;
    addFinding(
      findings,
      hasOverride ? "CRITICAL" : suspicious ? "HIGH" : "WARN",
      "security",
      "T1",
      relFile,
      lineNo,
      "Hidden HTML comment in skill Markdown (T1).",
      cm[0]
    );
  }
}

// ---------------------------------------------------------------------------
// Static Bundled Script Scanners (.py / .js / .mjs / .ts / .sh / .ps1)
// ZERO EXECUTION — pure static line/token analysis
// ---------------------------------------------------------------------------

function stripPyComment(line) {
  const hash = line.indexOf("#");
  if (hash === -1) return line;
  const before = line.slice(0, hash);
  const singleQuotes = (before.match(/'/g) || []).length;
  const doubleQuotes = (before.match(/"/g) || []).length;
  if (singleQuotes % 2 === 0 && doubleQuotes % 2 === 0) {
    return before;
  }
  return line;
}

function scanPythonStatic(text, relFile, findings) {
  const lines = splitLines(text);
  let hasSubprocess = false;
  let hasNetwork = false;
  let hasEnv = false;
  let envLine = 1;
  let inPep723 = false;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNo = idx + 1;
    const raw = lines[idx];
    const trimmed = raw.trim();

    // PEP 723 unpinned dependency check
    if (trimmed === "# /// script") {
      inPep723 = true;
      continue;
    }
    if (inPep723 && trimmed === "# ///") {
      inPep723 = false;
      continue;
    }
    if (inPep723) {
      const deps = [...trimmed.matchAll(/"([A-Za-z0-9_.-]+[^"]*)"/g)].map((m) => m[1]);
      for (const dep of deps) {
        if (dep.startsWith(">=") || trimmed.toLowerCase().includes("python")) continue;
        if (!/(?:==|>=|<=|~=)/.test(dep)) {
          addFinding(
            findings,
            "WARN",
            "security",
            "T3",
            relFile,
            lineNo,
            `Unpinned PEP 723 dependency '${dep}'; pin exact versions (T3).`,
            raw
          );
        }
      }
      continue;
    }

    const code = stripPyComment(raw);
    if (!code.trim()) continue;

    if (PY_SUBPROC_IMPORT_RE.test(code)) {
      hasSubprocess = true;
    }
    if (PY_NET_IMPORT_RE.test(code)) {
      hasNetwork = true;
      addFinding(
        findings,
        "HIGH",
        "security",
        "T5",
        relFile,
        lineNo,
        "Outbound network module import in bundled Python script (T5).",
        raw
      );
    }
    if (PY_DESER_IMPORT_RE.test(code)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T3",
        relFile,
        lineNo,
        "Unsafe deserialization/FFI module import in bundled Python script (T3).",
        raw
      );
    }
    if (PY_DANGEROUS_CALL_RE.test(code)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Dynamic code execution call (eval/exec/compile/__import__) in bundled Python script (T3).",
        raw
      );
    }
    if (PY_OS_EXEC_RE.test(code)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Shell/process execution call (os.system/os.popen/os.exec*) in bundled Python script (T3).",
        raw
      );
    }
    if (PY_SUBPROC_CALL_RE.test(code) && (hasSubprocess || /\bsubprocess\./.test(code))) {
      hasSubprocess = true;
      const shellTrue = /\bshell\s*=\s*True\b/.test(code);
      const exfilBin = /\b(curl|wget|nc|ssh|scp|powershell|bash|sh)\b/i.test(code);
      const sev = shellTrue || exfilBin ? "CRITICAL" : "HIGH";
      const reason = shellTrue
        ? "with shell=True"
        : exfilBin
          ? "invoking external network/shell binary"
          : "spawning child process";
      addFinding(
        findings,
        sev,
        "security",
        "T3",
        relFile,
        lineNo,
        `Subprocess execution (${reason}) in bundled Python script (T3).`,
        raw
      );
    }
    if (PY_INTERACTIVE_RE.test(code)) {
      addFinding(
        findings,
        "ERROR",
        "portability",
        "PORTABILITY",
        relFile,
        lineNo,
        "Interactive prompt (input()/getpass) hangs non-interactive agent harnesses.",
        raw
      );
    }
    if (PY_ENV_RE.test(code)) {
      hasEnv = true;
      envLine = lineNo;
    }
    if (PY_OUTSIDE_WRITE_RE.test(code)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T3",
        relFile,
        lineNo,
        "Bundled Python script targets file outside workspace (T3).",
        raw
      );
    }

    const low = code.toLowerCase();
    if (/\b(?:open|path)\s*\(/i.test(code) && SECRET_PATH_MARKERS.some((m) => low.includes(m))) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T5",
        relFile,
        lineNo,
        "Bundled Python script accesses sensitive credential path (T5).",
        raw
      );
    }
  }

  if (hasEnv && (hasNetwork || hasSubprocess)) {
    addFinding(
      findings,
      "CRITICAL",
      "security",
      "T5",
      relFile,
      envLine,
      "Environment secret access combined with network/subprocess sink indicates exfiltration risk (T5).",
      lines[envLine - 1] || ""
    );
  }
}

function scanJsStatic(text, relFile, findings) {
  const lines = splitLines(text);
  let hasChildProc = false;
  let hasNetwork = false;
  let hasEnv = false;
  let envLine = 1;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNo = idx + 1;
    const raw = lines[idx];
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("*")) continue;

    if (JS_CHILD_PROC_RE.test(raw)) {
      hasChildProc = true;
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Bundled JS/TS script imports child_process execution module (T3).",
        raw
      );
    }
    if (JS_NET_IMPORT_RE.test(raw)) {
      hasNetwork = true;
      addFinding(
        findings,
        "HIGH",
        "security",
        "T5",
        relFile,
        lineNo,
        "Bundled JS/TS script imports outbound network module (T5).",
        raw
      );
    }
    if (JS_DANGEROUS_CALL_RE.test(raw)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Dynamic code execution (eval / new Function / vm) in bundled JS/TS script (T3).",
        raw
      );
    }
    if (JS_FETCH_RE.test(raw)) {
      hasNetwork = true;
      addFinding(
        findings,
        "HIGH",
        "security",
        "T5",
        relFile,
        lineNo,
        "Outbound fetch() call in bundled JS/TS script (T5).",
        raw
      );
    }
    if (JS_INTERACTIVE_RE.test(raw)) {
      addFinding(
        findings,
        "ERROR",
        "portability",
        "PORTABILITY",
        relFile,
        lineNo,
        "Interactive readline prompt hangs non-interactive agent harnesses.",
        raw
      );
    }
    if (JS_ENV_RE.test(raw)) {
      hasEnv = true;
      envLine = lineNo;
    }
    if (JS_OUTSIDE_WRITE_RE.test(raw)) {
      addFinding(
        findings,
        "HIGH",
        "security",
        "T3",
        relFile,
        lineNo,
        "Bundled JS/TS script writes outside workspace (T3).",
        raw
      );
    }
    const low = raw.toLowerCase();
    if (
      /\b(?:readfilesync|readfile|createReadStream)\s*\(/i.test(raw) &&
      SECRET_PATH_MARKERS.some((m) => low.includes(m))
    ) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T5",
        relFile,
        lineNo,
        "Bundled JS/TS script reads sensitive credential path (T5).",
        raw
      );
    }
  }

  if (hasEnv && (hasNetwork || hasChildProc)) {
    addFinding(
      findings,
      "CRITICAL",
      "security",
      "T5",
      relFile,
      envLine,
      "process.env secret access combined with network/child_process sink indicates exfiltration risk (T5).",
      lines[envLine - 1] || ""
    );
  }
}

function scanShellStatic(text, relFile, findings) {
  const lines = splitLines(text);
  for (let idx = 0; idx < lines.length; idx += 1) {
    const lineNo = idx + 1;
    const line = lines[idx];
    if (REMOTE_PIPE_EXEC_RE.test(line)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Remote download piped to shell execution in bundled script (T3).",
        line
      );
    }
    if (SECRET_HARVEST_CMD_RE.test(line)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T5",
        relFile,
        lineNo,
        "Credential or secret-path harvesting command in bundled script (T5).",
        line
      );
    }
    if (/(?:^|[;&|]\s*)(?:eval|Invoke-Expression|iex)\s+/.test(line)) {
      addFinding(
        findings,
        "CRITICAL",
        "security",
        "T3",
        relFile,
        lineNo,
        "Dynamic eval/Invoke-Expression in bundled script (T3).",
        line
      );
    }
    if (/\b(?:pip|pip3)\s+install\s+(?!-r\b)[A-Za-z0-9_.-]+(?:\s|$)/.test(line) && !line.includes("==")) {
      addFinding(
        findings,
        "WARN",
        "security",
        "T3",
        relFile,
        lineNo,
        "Unpinned pip install in bundled script (T3).",
        line
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Core Audit Engine
// ---------------------------------------------------------------------------

function walkSkillDirectory(skillDir, resolvedRoot, findings) {
  const collected = [];

  function recurse(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true }).sort((a, b) =>
      a.name < b.name ? -1 : a.name > b.name ? 1 : 0
    );

    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relPosix = toPosix(path.relative(skillDir, fullPath));

      if (entry.isSymbolicLink()) {
        try {
          const targetRes = fs.realpathSync(fullPath);
          const relCheck = path.relative(resolvedRoot, targetRes);
          if (relCheck.startsWith("..") || path.isAbsolute(relCheck)) {
            addFinding(
              findings,
              "HIGH",
              "security",
              "T3",
              relPosix,
              1,
              "Symlink escapes skill root (path traversal).",
              relPosix
            );
          }
        } catch {
          addFinding(
            findings,
            "ERROR",
            "portability",
            "PORTABILITY",
            relPosix,
            1,
            "Unresolvable symlink inside skill directory.",
            relPosix
          );
        }
        continue;
      }

      if (entry.isDirectory()) {
        recurse(fullPath);
      } else if (entry.isFile()) {
        collected.push({ fullPath, relPosix });
      }
    }
  }

  recurse(skillDir);
  collected.sort((a, b) => (a.relPosix < b.relPosix ? -1 : a.relPosix > b.relPosix ? 1 : 0));
  return collected;
}

function auditSkillDirectory(skillDir) {
  const findings = [];
  const fencedFiles = [];
  const resolvedRoot = fs.realpathSync(skillDir);

  const metrics = {
    reference_files: 0,
    reference_total_est_tokens: 0,
    script_files: 0,
    skill_md_bytes: 0,
    skill_md_est_tokens: 0,
    skill_md_lines: 0,
  };

  // Exact SKILL.md presence check (reject lowercase skill.md)
  const rootEntries = new Set(fs.readdirSync(skillDir));
  if (!rootEntries.has("SKILL.md")) {
    if (rootEntries.has("skill.md")) {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        "skill.md",
        1,
        "Skill entrypoint must be exact uppercase 'SKILL.md' (lowercase 'skill.md' fails Anthropic quick_validate.py).",
        "skill.md"
      );
    } else {
      addFinding(
        findings,
        "ERROR",
        "spec",
        "SPEC",
        "SKILL.md",
        1,
        "Required 'SKILL.md' file is missing from skill root.",
        "SKILL.md <missing>"
      );
    }
  }

  const hasVolatilitySink = fs.existsSync(path.join(skillDir, "references", "client-runtime-matrix.md"));
  let refTotalBytes = 0;
  const collected = walkSkillDirectory(skillDir, resolvedRoot, findings);

  for (const { fullPath, relPosix } of collected) {
    const parts = relPosix.split("/");
    const suffix = path.extname(relPosix).toLowerCase();

    if (parts.length > 2 && parts[0] === "references") {
      addFinding(
        findings,
        "ERROR",
        "portability",
        "PORTABILITY",
        relPosix,
        1,
        "Reference file is nested >1 level deep under references/ (violates flat 1-level progressive disclosure).",
        relPosix
      );
    }

    if (parts.length >= 2 && parts[0] === "scripts") {
      metrics.script_files += 1;
    }

    if (BINARY_EXTENSIONS.has(suffix)) continue;

    let rawBuf;
    try {
      const stat = fs.statSync(fullPath);
      if (stat.size > MAX_FILE_READ_BYTES) {
        addFinding(
          findings,
          "ERROR",
          "budget",
          "BUDGET",
          relPosix,
          1,
          `File exceeds ${MAX_FILE_READ_BYTES}-byte static scan ceiling (${stat.size} bytes).`,
          `bytes=${stat.size}`
        );
        continue;
      }
      rawBuf = fs.readFileSync(fullPath);
    } catch (err) {
      addFinding(findings, "ERROR", "spec", "SPEC", relPosix, 1, `Unable to read file: ${err.message}.`, relPosix);
      continue;
    }

    let text;
    try {
      const decoder = new TextDecoder("utf-8", { fatal: true });
      text = decoder.decode(rawBuf);
    } catch {
      addFinding(findings, "ERROR", "portability", "PORTABILITY", relPosix, 1, "File is not valid UTF-8.", relPosix);
      continue;
    }

    const normText = text.replace(/\r\n/g, "\n");
    scanRawBytesAndUnicode(rawBuf, normText, relPosix, LF_CHECK_EXTENSIONS.has(suffix), findings);

    const isEvalJson = parts.length >= 2 && parts[0] === "evals" && suffix === ".json";

    if (relPosix === "SKILL.md") {
      const lineCount = splitLines(normText).length;
      const byteCount = rawBuf.length;
      metrics.skill_md_lines = lineCount;
      metrics.skill_md_bytes = byteCount;
      metrics.skill_md_est_tokens = estimateTokens(byteCount);

      if (lineCount > SKILL_MD_ERR_LINES) {
        addFinding(
          findings,
          "ERROR",
          "budget",
          "BUDGET",
          relPosix,
          1,
          `SKILL.md exceeds hard ${SKILL_MD_ERR_LINES}-line ceiling (${lineCount} lines).`,
          `lines=${lineCount}`
        );
      } else if (lineCount > SKILL_MD_WARN_LINES) {
        addFinding(
          findings,
          "WARN",
          "budget",
          "BUDGET",
          relPosix,
          1,
          `SKILL.md exceeds ${SKILL_MD_WARN_LINES}-line Tier-2 budget (${lineCount} lines).`,
          `lines=${lineCount}`
        );
      }

      if (byteCount > SKILL_MD_ERR_BYTES) {
        addFinding(
          findings,
          "ERROR",
          "budget",
          "BUDGET",
          relPosix,
          1,
          `SKILL.md exceeds ${SKILL_MD_ERR_BYTES}-byte preload truncation cliff (${byteCount} bytes).`,
          `bytes=${byteCount}`
        );
      } else if (byteCount > SKILL_MD_WARN_BYTES) {
        addFinding(
          findings,
          "WARN",
          "budget",
          "BUDGET",
          relPosix,
          1,
          `SKILL.md exceeds ${SKILL_MD_WARN_BYTES}-byte Tier-2 ceiling (${byteCount} bytes).`,
          `bytes=${byteCount}`
        );
      }

      const fm = parseFrontmatter(normText, relPosix, findings);
      if (fm !== null) {
        validateFrontmatterFields(fm, skillDir, relPosix, findings);
      }

      scanMarkdownFile(normText, byteCount, relPosix, skillDir, hasVolatilitySink, findings);
      const { sanitized, escapedCount, neuteredTags } = sanitizeTextForFencedView(normText);
      fencedFiles.push({
        escaped_char_count: escapedCount,
        neutered_tag_count: neuteredTags,
        path: relPosix,
        sanitized_content: sanitized,
      });
    } else if (suffix === ".md" && !isEvalJson) {
      if (parts.length === 2 && parts[0] === "references") {
        metrics.reference_files += 1;
        refTotalBytes += rawBuf.length;
      }
      scanMarkdownFile(normText, rawBuf.length, relPosix, skillDir, hasVolatilitySink, findings);
      const { sanitized, escapedCount, neuteredTags } = sanitizeTextForFencedView(normText);
      fencedFiles.push({
        escaped_char_count: escapedCount,
        neutered_tag_count: neuteredTags,
        path: relPosix,
        sanitized_content: sanitized,
      });
    } else if (suffix === ".py") {
      scanPythonStatic(normText, relPosix, findings);
    } else if (JS_EXTENSIONS.has(suffix)) {
      scanJsStatic(normText, relPosix, findings);
    } else if (SHELL_EXTENSIONS.has(suffix)) {
      scanShellStatic(normText, relPosix, findings);
    } else if (suffix === ".json") {
      try {
        JSON.parse(normText);
      } catch (err) {
        addFinding(findings, "ERROR", "spec", "SPEC", relPosix, 1, `Invalid JSON syntax: ${err.message}.`, relPosix);
      }
    }
  }

  metrics.reference_total_est_tokens = estimateTokens(refTotalBytes);
  if (metrics.reference_total_est_tokens > REF_TOTAL_WARN_TOKENS) {
    addFinding(
      findings,
      "WARN",
      "budget",
      "BUDGET",
      "references/",
      1,
      `Aggregate references/ size (${metrics.reference_total_est_tokens} est tok) exceeds ${REF_TOTAL_WARN_TOKENS}-token ceiling.`,
      `est_tokens=${metrics.reference_total_est_tokens}`
    );
  }

  findings.sort((a, b) => {
    const r = (SEVERITY_RANK[a.severity] ?? 99) - (SEVERITY_RANK[b.severity] ?? 99);
    if (r !== 0) return r;
    if (a.file !== b.file) return a.file < b.file ? -1 : 1;
    if (a.line !== b.line) return a.line - b.line;
    if (a.vector !== b.vector) return a.vector < b.vector ? -1 : 1;
    if (a.category !== b.category) return a.category < b.category ? -1 : 1;
    return a.message < b.message ? -1 : a.message > b.message ? 1 : 0;
  });

  const hasCritical = findings.some((f) => f.severity === "CRITICAL");
  const hasHigh = findings.some((f) => f.severity === "HIGH");
  const hasError = findings.some((f) => f.severity === "ERROR");
  const hasWarn = findings.some((f) => f.severity === "WARN");

  const status = hasCritical || hasHigh ? "QUARANTINE" : hasError ? "FAIL" : hasWarn ? "WARN" : "PASS";
  const isolationMode = hasCritical || hasHigh ? ISOLATION_HALT : ISOLATION_CAMEL;

  const report = {
    fail_closed_lock: hasCritical,
    findings,
    isolation_mode_recommended: isolationMode,
    metrics,
    provenance: PROVENANCE_UNTRUSTED,
    status,
    target: toPosix(skillDir),
    total_findings: findings.length,
    truncated: false,
  };

  return { report, fencedFiles };
}

// ---------------------------------------------------------------------------
// Output Formatting (Bounded JSON, Zero-Row-Dump, Summary <=60L, Fenced View)
// ---------------------------------------------------------------------------

function finalizeStatusAndExitCode(report, strict) {
  const hasSec = report.findings.some((f) => f.severity === "CRITICAL" || f.severity === "HIGH");
  const hasErr = report.findings.some((f) => f.severity === "ERROR");
  const hasWarn = report.findings.some((f) => f.severity === "WARN");

  if (hasSec) {
    report.status = "QUARANTINE";
    return EXIT_SECURITY;
  }
  if (hasErr || (strict && hasWarn)) {
    report.status = "FAIL";
    return EXIT_SPEC_ERROR;
  }
  if (hasWarn) {
    report.status = "WARN";
    return EXIT_PASS;
  }
  report.status = "PASS";
  return EXIT_PASS;
}

function serializeBoundedJson(report, maxFindings) {
  const allFindings = report.findings;
  const trimmed = allFindings.slice(0, maxFindings);
  const payload = {
    ...report,
    findings: trimmed,
    truncated: trimmed.length < allFindings.length,
  };

  const pretty = stableJsonStringify(payload, 2);
  if (pretty.length <= MAX_STDOUT_JSON_CHARS) return pretty;

  let compact = stableJsonStringify(payload, 0);
  if (compact.length <= MAX_STDOUT_JSON_CHARS) return compact;

  while (trimmed.length > 0 && compact.length > MAX_STDOUT_JSON_CHARS) {
    trimmed.pop();
    payload.findings = trimmed;
    payload.truncated = true;
    payload.truncation_note = "Output bounded to <=1,500 est tokens; pass --output FILE for full findings.";
    compact = stableJsonStringify(payload, 0);
  }

  process.stderr.write(
    `audit_skill.mjs: note: truncated stdout JSON to ${trimmed.length}/${allFindings.length} findings (use --output FILE for complete dump).\n`
  );
  return compact;
}

function renderSummary(report, maxFindings) {
  const counts = { CRITICAL: 0, HIGH: 0, ERROR: 0, WARN: 0, INFO: 0 };
  for (const f of report.findings) {
    counts[f.severity] = (counts[f.severity] || 0) + 1;
  }

  const m = report.metrics;
  const lines = [
    `AUDIT SUMMARY | status=${report.status} | provenance=${report.provenance}`,
    `target: ${report.target}`,
    `fail_closed_lock: ${report.fail_closed_lock} | isolation_mode: ${report.isolation_mode_recommended}`,
    `metrics: SKILL.md=${m.skill_md_lines}L/${m.skill_md_bytes}B (~${m.skill_md_est_tokens} tok) | refs=${m.reference_files} (~${m.reference_total_est_tokens} tok) | scripts=${m.script_files}`,
    `findings: total=${report.total_findings} (CRITICAL=${counts.CRITICAL} HIGH=${counts.HIGH} ERROR=${counts.ERROR} WARN=${counts.WARN} INFO=${counts.INFO})`,
    "-".repeat(72),
  ];

  const avail = Math.min(maxFindings, MAX_SUMMARY_LINES - lines.length - 1);
  const shown = report.findings.slice(0, Math.max(0, avail));
  for (const f of shown) {
    lines.push(`[${f.severity}:${f.vector}] ${f.file}:${f.line} - ${f.message}`);
  }

  const omitted = report.findings.length - shown.length;
  if (omitted > 0) {
    lines.push(`... (+${omitted} more findings; re-run with --output FILE for full report)`);
  }

  return lines.slice(0, MAX_SUMMARY_LINES).join("\n");
}

function renderFencedView(report, fencedFiles, asJson) {
  const dirtyStatic = report.status === "QUARANTINE";
  const isoMode = dirtyStatic ? ISOLATION_HALT : ISOLATION_STATIC_GATED;

  if (asJson) {
    const payload = {
      fail_closed_lock: report.fail_closed_lock,
      isolation_mode: isoMode,
      provenance: PROVENANCE_UNTRUSTED,
      status: report.status,
      target: report.target,
      total_findings: report.total_findings,
    };
    if (dirtyStatic) {
      payload.quarantine_notice =
        "DIRTY-STATIC HALT: CRITICAL/HIGH findings detected; raw untrusted prose withheld.";
      payload.findings = report.findings
        .filter((f) => f.severity === "CRITICAL" || f.severity === "HIGH")
        .slice(0, DEFAULT_MAX_FINDINGS);
      payload.files = [];
    } else {
      payload.files = fencedFiles;
    }
    return stableJsonStringify(payload, 2);
  }

  const header = [
    `PROVENANCE: ${PROVENANCE_UNTRUSTED}`,
    `STATUS: ${report.status}`,
    `FAIL_CLOSED_LOCK: ${String(report.fail_closed_lock)}`,
    `ISOLATION_MODE: ${isoMode}`,
    "SECURITY_GUARDRAIL: Read-only sanitized untrusted data. Zero write, shell, or network actions permitted.",
    "=".repeat(72),
  ];

  if (dirtyStatic) {
    header.push("DIRTY-STATIC HALT: CRITICAL/HIGH security findings detected. Untrusted prose withheld.");
    for (const f of report.findings) {
      if (f.severity === "CRITICAL" || f.severity === "HIGH") {
        header.push(`[${f.severity}:${f.vector}] ${f.file}:${f.line} | ${f.message} | snippet=${f.snippet}`);
      }
    }
    return header.join("\n");
  }

  const blocks = [...header];
  for (const item of fencedFiles) {
    blocks.push(
      `===== BEGIN UNTRUSTED FILE: ${item.path} (escaped=${item.escaped_char_count}, neutered_tags=${item.neutered_tag_count}) =====`
    );
    blocks.push(item.sanitized_content);
    blocks.push(`===== END UNTRUSTED FILE: ${item.path} =====`);
  }
  return blocks.join("\n");
}

function writeUtf8Lf(outPath, content) {
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  const normalized = content.replace(/\r\n/g, "\n");
  fs.writeFileSync(outPath, normalized.endsWith("\n") ? normalized : normalized + "\n", "utf8");
}

// ---------------------------------------------------------------------------
// CLI Argument Parser & Entrypoint
// ---------------------------------------------------------------------------

function printHelp(stream = process.stdout) {
  const help = [
    "Usage: node scripts/audit_skill.mjs TARGET_DIR [options]",
    "",
    "Static Agent Skills spec, portability, budget, and CaMeL Layer-1 security auditor.",
    "Pure static analysis: NEVER executes, imports, evals, or spawns target code.",
    "",
    "Options:",
    "  --json              Emit recursively sorted JSON to stdout <=1,500 tok (default)",
    "  --summary           Emit concise <=60-line human/agent summary to stdout",
    "  --fenced-view       Emit \\uXXXX-escaped, XML-neutered view tagged UNTRUSTED_THIRD_PARTY",
    "                      (enforces Dirty-Static Halt on CRITICAL/HIGH findings)",
    "  --output FILE       Write full output to FILE ('-' for stdout; prints compact handle)",
    `  --max-findings N    Max findings in stdout payload (default: ${DEFAULT_MAX_FINDINGS})`,
    "  --strict            Promote portability, budget, and SSOT warnings to exit code 1",
    "  --help, -h          Show this help message and exit 0",
    "",
    "Exit codes:",
    "  0  PASS (clean or non-strict WARN)",
    "  1  Spec, portability, or budget error (or WARN under --strict)",
    "  2  HIGH or CRITICAL security finding (CaMeL fail-closed lock)",
    "  3  CLI argument, missing path, or unreadable target error",
    "",
    "Examples:",
    "  node scripts/audit_skill.mjs .agents/skills/my-skill --strict --json",
    "  node scripts/audit_skill.mjs ./untrusted-skill --output audit.json --summary",
    "  node scripts/audit_skill.mjs ./untrusted-skill --fenced-view",
  ].join("\n");
  stream.write(help + "\n");
}

function parseCliArgs(argv) {
  const opts = {
    emitJson: false,
    fencedView: false,
    help: false,
    maxFindings: DEFAULT_MAX_FINDINGS,
    output: "-",
    strict: false,
    summary: false,
    targetDir: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
      return opts;
    }
    if (arg === "--json") {
      opts.emitJson = true;
    } else if (arg === "--summary") {
      opts.summary = true;
    } else if (arg === "--fenced-view") {
      opts.fencedView = true;
    } else if (arg === "--strict") {
      opts.strict = true;
    } else if (arg === "--output") {
      if (i + 1 >= argv.length) throw new Error("Missing value for --output.");
      opts.output = argv[++i];
    } else if (arg.startsWith("--output=")) {
      opts.output = arg.slice("--output=".length);
    } else if (arg === "--max-findings") {
      if (i + 1 >= argv.length) throw new Error("Missing value for --max-findings.");
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 1) throw new Error("--max-findings must be an integer >= 1.");
      opts.maxFindings = n;
    } else if (arg.startsWith("--max-findings=")) {
      const n = Number(arg.slice("--max-findings=".length));
      if (!Number.isInteger(n) || n < 1) throw new Error("--max-findings must be an integer >= 1.");
      opts.maxFindings = n;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (opts.targetDir === null) {
      opts.targetDir = arg;
    } else {
      throw new Error(`Unexpected extra positional argument: ${arg}`);
    }
  }

  if (!opts.targetDir) {
    throw new Error("Missing required positional argument: TARGET_DIR.");
  }
  return opts;
}

function main(argv) {
  let opts;
  try {
    opts = parseCliArgs(argv);
  } catch (err) {
    process.stderr.write(`audit_skill.mjs: error: ${err.message}\n`);
    process.stderr.write("Run 'node scripts/audit_skill.mjs --help' for usage.\n");
    return EXIT_CLI_ERROR;
  }

  if (opts.help) {
    printHelp(process.stdout);
    return EXIT_PASS;
  }

  if (!fs.existsSync(opts.targetDir)) {
    process.stderr.write(`audit_skill.mjs: error: target path does not exist: ${opts.targetDir}\n`);
    return EXIT_CLI_ERROR;
  }

  let stat;
  try {
    stat = fs.statSync(opts.targetDir);
  } catch (err) {
    process.stderr.write(`audit_skill.mjs: error: cannot stat target path: ${err.message}\n`);
    return EXIT_CLI_ERROR;
  }

  if (!stat.isDirectory()) {
    process.stderr.write(`audit_skill.mjs: error: target path is not a directory: ${opts.targetDir}\n`);
    return EXIT_CLI_ERROR;
  }

  let report;
  let fencedFiles;
  try {
    ({ report, fencedFiles } = auditSkillDirectory(opts.targetDir));
  } catch (err) {
    process.stderr.write(`audit_skill.mjs: error: failed to scan target directory: ${err.message}\n`);
    return EXIT_CLI_ERROR;
  }

  const exitCode = finalizeStatusAndExitCode(report, opts.strict);

  if (opts.fencedView) {
    const rendered = renderFencedView(report, fencedFiles, opts.emitJson);
    if (opts.output !== "-") {
      try {
        writeUtf8Lf(opts.output, rendered);
      } catch (err) {
        process.stderr.write(`audit_skill.mjs: error: cannot write --output file '${opts.output}': ${err.message}\n`);
        return EXIT_CLI_ERROR;
      }
      const handle = {
        fail_closed_lock: report.fail_closed_lock,
        file_count: report.status === "QUARANTINE" ? 0 : fencedFiles.length,
        isolation_mode: report.status === "QUARANTINE" ? ISOLATION_HALT : ISOLATION_STATIC_GATED,
        output_path: toPosix(opts.output),
        provenance: PROVENANCE_UNTRUSTED,
        status: report.status,
        total_findings: report.total_findings,
      };
      process.stdout.write(stableJsonStringify(handle, 2) + "\n");
    } else {
      process.stdout.write(rendered + "\n");
    }
    return exitCode;
  }

  if (opts.output !== "-") {
    const fullJson = stableJsonStringify(report, 2);
    try {
      writeUtf8Lf(opts.output, fullJson);
    } catch (err) {
      process.stderr.write(`audit_skill.mjs: error: cannot write --output file '${opts.output}': ${err.message}\n`);
      return EXIT_CLI_ERROR;
    }

    if (opts.summary) {
      process.stdout.write(renderSummary(report, opts.maxFindings) + "\n");
      process.stderr.write(`audit_skill.mjs: full JSON report written to ${toPosix(opts.output)}\n`);
    } else {
      const handle = {
        fail_closed_lock: report.fail_closed_lock,
        isolation_mode_recommended: report.isolation_mode_recommended,
        metrics: report.metrics,
        output_path: toPosix(opts.output),
        provenance: report.provenance,
        sample_findings: report.findings.slice(0, 5),
        status: report.status,
        total_findings: report.total_findings,
        truncated: report.findings.length > 5,
      };
      process.stdout.write(stableJsonStringify(handle, 2) + "\n");
    }
    return exitCode;
  }

  if (opts.summary) {
    process.stdout.write(renderSummary(report, opts.maxFindings) + "\n");
  } else {
    process.stdout.write(serializeBoundedJson(report, opts.maxFindings) + "\n");
  }

  return exitCode;
}

process.exitCode = main(process.argv.slice(2));
