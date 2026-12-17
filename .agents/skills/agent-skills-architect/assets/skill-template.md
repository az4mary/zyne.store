---
name: audit-sql-migrations
description: >-
  Audits SQL database migration files for table-locking operations, destructive
  column drops, and missing rollback steps. Use when writing, reviewing, or
  troubleshooting schema migrations or ALTER TABLE scripts, even if the user
  does not say "migration". Do not use for application ORM query tuning or
  general database administration.
license: Apache-2.0
metadata:
  author: team-platform
  version: "1.0"
  portability-tier: tier-a-portable-core
---

# Audit SQL Migrations

## 1. Immutable Invariants

- Resolve all relative paths (`scripts/`, `references/`, `assets/`) against this skill directory using POSIX `/` separators.
- Inspect actual migration files before reporting findings; state `BLOCKED` if target paths or schema context are missing.
- Keep execution read-only by default; request confirmation before modifying any already-applied migration.

## 2. Routing & Reference Map

| Need | Target Resource (1 Hop) |
| :--- | :--- |
| Static lock-risk analyzer | `scripts/check_locks.mjs` (run `--help` first; do not read source) |
| Engine-specific lock rules | `references/postgres-locks.md` (load only when lock levels are ambiguous) |

## 3. Workflow

1. Locate all pending migration files relative to the workspace root.
2. Run `node scripts/check_locks.mjs --input <migration-file> --json` and parse the JSON `status` and `findings` fields (do not rely on exit code `0` alone).
3. Load `references/postgres-locks.md` only if a finding requires lock-mode verification.
4. Report risks ordered by severity with concrete, non-locking rewrites.

## 4. Gotchas

- Avoid `CREATE INDEX` without `CONCURRENTLY` on large tables because it blocks concurrent writes.
- Include `WHERE deleted_at IS NULL` on partial unique indexes for soft-deleted tables.

## 5. Verification & Stop Criteria

- [ ] Every finding cites exact file path, statement, and safe remediation.
- [ ] Zero unverified claims or edits to applied migrations without explicit approval.
