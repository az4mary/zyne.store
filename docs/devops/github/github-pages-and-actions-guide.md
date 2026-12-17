# GitHub Pages & GitHub Actions — Operational Playbook

> **Author:** Claire Bennett, Technical Documentation Engineer  
> **Scope:** Task-oriented reference synthesized from official GitHub Docs (crawled up to 2 levels deep from [GitHub Pages](https://docs.github.com/en/pages) and [GitHub Actions](https://docs.github.com/en/actions), plus key linked reference tables).  
> **Use this doc to:** Set up, deploy, secure, automate, and troubleshoot static sites on GitHub Pages and CI/CD workflows in GitHub Actions (including the active workflows in `zyne.store`).

---

## Table of Contents

1. [GitHub Pages — Operational Guide](#1-github-pages--operational-guide)
   - [1.1 Site Types & Visibility](#11-site-types--visibility)
   - [1.2 Choosing & Configuring a Publishing Source](#12-choosing--configuring-a-publishing-source)
   - [1.3 Deploying Pages with a Custom GitHub Actions Workflow](#13-deploying-pages-with-a-custom-github-actions-workflow)
   - [1.4 Custom Domains, Verification, DNS & HTTPS](#14-custom-domains-verification-dns--https)
   - [1.5 Custom 404 Pages, Submodules & Jekyll Notes](#15-custom-404-pages-submodules--jekyll-notes)
   - [1.6 Unpublishing vs. Deleting a Site](#16-unpublishing-vs-deleting-a-site)
   - [1.7 GitHub Pages Limits & Quotas](#17-github-pages-limits--quotas)
   - [1.8 GitHub Pages Troubleshooting Checklist](#18-github-pages-troubleshooting-checklist)
2. [GitHub Actions — Operational Guide](#2-github-actions--operational-guide)
   - [2.1 Core Components & When to Use Actions vs. Apps](#21-core-components--when-to-use-actions-vs-apps)
   - [2.2 Workflow Triggers & Filtering](#22-workflow-triggers--filtering)
   - [2.3 Runners & Execution Environments](#23-runners--execution-environments)
   - [2.4 Concurrency & Queuing](#24-concurrency--queuing)
   - [2.5 Caching vs. Artifacts](#25-caching-vs-artifacts)
   - [2.6 Deployment Environments & Protection Rules](#26-deployment-environments--protection-rules)
   - [2.7 Workflow Commands & Environment Files](#27-workflow-commands--environment-files)
   - [2.8 Reusing Workflows & Custom Actions](#28-reusing-workflows--custom-actions)
   - [2.9 Safe Bot Commit-and-Push Pattern](#29-safe-bot-commit-and-push-pattern)
   - [2.10 Security, `GITHUB_TOKEN`, Secrets & Hardening](#210-security-github_token-secrets--hardening)
   - [2.11 GitHub Actions System Limits](#211-github-actions-system-limits)
   - [2.12 Monitoring, Debugging & Troubleshooting Workflows](#212-monitoring-debugging--troubleshooting-workflows)
3. [Repository Notes for `zyne.store`](#3-repository-notes-for-zynestore)
4. [Appendix: 2-Level Source Documentation Map](#4-appendix-2-level-source-documentation-map)

---

## 1. GitHub Pages — Operational Guide

### 1.1 Site Types & Visibility

| Property | User / Organization Site | Project Site |
| :--- | :--- | :--- |
| **Repository name** | Must be `<owner>.github.io` | Any repository name |
| **Account limit** | Max **1** per user/organization account | Max **1** per repository |
| **Default URL** | `https://<owner>.github.io` | `https://<owner>.github.io/<repo>` |
| **Custom domain inheritance** | Setting a custom domain here applies to all project sites under `<owner>` (e.g., `custom.com/<repo>`) unless overridden per repo | Can override account default with its own custom domain |

> **Visibility warning:** Published GitHub Pages sites are **public on the internet even when the source repository is private** (unless using GitHub Enterprise Cloud private Pages). Never commit secrets or sensitive data into published files. Visitor IP addresses are logged by GitHub for security purposes.

---

### 1.2 Choosing & Configuring a Publishing Source

Navigate to **Repository → Settings → Pages → Build and deployment → Source** and pick one of two modes:

| Criterion | Deploy from a branch | GitHub Actions (Custom workflow) |
| :--- | :--- | :--- |
| **Best for** | Plain HTML/CSS/JS or standard Jekyll sites | Vite, React, Next.js, Astro, Hugo, custom build/validation pipelines |
| **Allowed source** | Any branch, root (`/`) or `/docs` folder | Any build output directory packaged as a Pages artifact |
| **10 builds/hour soft limit** | Applies | **Does not apply** |
| **Symlinks in repo** | Unsupported (fails/ignored) | Supported during build (though final artifact tar must not contain symlinks/hard links) |
| **`CNAME` file in repo** | Auto-created/updated when saving custom domain in Settings | **Not created and ignored** — manage custom domain strictly in Settings → Pages |
| **Push via `GITHUB_TOKEN`** | **Does not trigger** a branch Pages build | Controlled by workflow triggers (`push`, `workflow_dispatch`, etc.) |

**Branch-mode gotchas:**
- If you delete the `/docs` folder while `/docs` is set as your publishing source, builds fail.
- If a branch-published site stops auto-publishing, verify that a user with admin permissions and a verified email pushed to the publishing branch.
- To bypass Jekyll processing in branch mode (e.g., files starting with `_`), add an empty `.nojekyll` file at the source root.

---

### 1.3 Deploying Pages with a Custom GitHub Actions Workflow

Enable **Settings → Pages → Source: GitHub Actions**, then create a workflow using the official Pages action trio:
1. `actions/configure-pages@v5` — Enables Pages and exposes site metadata (`base_path`, `origin`, etc.).
2. `actions/upload-pages-artifact@v4` — Packages your build output into a gzipped single tar archive (**< 10 GB**, **no symlinks or hard links**).
3. `actions/deploy-pages@v4` — Publishes the uploaded artifact to GitHub Pages.

**Mandatory requirements for the deploy job:**
- Minimum permissions: `pages: write` and `id-token: write` (plus `contents: read` for checkout).
- `needs: build` when build and deploy are separate jobs (otherwise deploy searches for a missing artifact).
- `environment` block pointing to `github-pages` (enforces branch/deployment protection rules) with `url: ${{ steps.deployment.outputs.page_url }}`.
- `concurrency` group to prevent overlapping deployments from racing.

#### Production Template (Separate Build & Deploy Jobs)

```yaml
name: Deploy Static Site to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false # Use true if rapid pushes should abort stale deploys

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v6
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: "npm"
      - name: Install & Build
        run: |
          npm ci
          npm run build
      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: dist

  deploy:
    runs-on: ubuntu-latest
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

> **Single-job shortcut:** If no build step is required, you can run `checkout`, `configure-pages`, `upload-pages-artifact` (with `path: '.'`), and `deploy-pages` inside a single `deploy` job.

---

### 1.4 Custom Domains, Verification, DNS & HTTPS

#### Safe Setup Order (Prevents Domain Takeover)
1. **Verify your custom domain first** in your personal Account Settings → Pages (or Organization Settings → Pages) using the provided DNS `TXT` challenge record.
   - Verification locks the domain **and its immediate subdomains** (e.g., `example.com` + `www.example.com`) to repositories owned by your account/org.
   - **Never create wildcard DNS records** (e.g., `*.example.com`) — verification does not protect multi-level subdomains like `b.a.example.com`.
   - Verifying a domain you own also releases it if another unverified GitHub account previously claimed it.
2. **Add the custom domain in Repository → Settings → Pages → Custom domain** *before* pointing DNS records to GitHub.
3. **Configure DNS records** at your DNS provider (allow up to **24 hours** for propagation):

| Domain Scenario | Record Type | Host / Name | Target / Value(s) |
| :--- | :--- | :--- | :--- |
| **Apex domain** (`example.com`) | `A` | `@` | `185.199.108.153`<br>`185.199.109.153`<br>`185.199.110.153`<br>`185.199.111.153` |
| **Apex domain (IPv6)** (`example.com`) | `AAAA` *(pair with `A` records)* | `@` | `2606:50c0:8000::153`<br>`2606:50c0:8001::153`<br>`2606:50c0:8002::153`<br>`2606:50c0:8003::153` |
| **Apex domain (provider-supported)** | `ALIAS` or `ANAME` | `@` | `<owner>.github.io` |
| **Subdomain** (`www.example.com`, `blog.example.com`) | `CNAME` | `www` / `blog` | `<owner>.github.io` |

> **Best practice:** Even when using an apex domain, configure a `www` subdomain `CNAME` as well — GitHub automatically secures both (`example.com` + `www.example.com`), and `CNAME` records are immune to future GitHub IP changes.

#### Verifying DNS Locally

- **Windows (PowerShell):**
  ```powershell
  Resolve-DnsName zyne.store -Type A
  Resolve-DnsName www.zyne.store -Type CNAME
  ```
- **macOS / Linux:**
  ```bash
  dig zyne.store +noall +answer -t A
  dig www.zyne.store +noall +answer -t CNAME
  ```

#### Securing with HTTPS
- Enable **Enforce HTTPS** in **Repository → Settings → Pages** once the TLS certificate finishes provisioning.
- **Certificate won't generate?** Remove any extra/stale `A`, `AAAA`, `ALIAS`, `ANAME` records on `@` or conflicting `CNAME` records on the subdomain.
- **Mixed content warnings?** Audit HTML/CSS/JS (and Jekyll `_layouts`) and replace all `http://` asset URLs with `https://`.

---

### 1.5 Custom 404 Pages, Submodules & Jekyll Notes

- **Custom 404 page:** Place `404.html` at the published site root (or `404.md` with YAML front matter `permalink: /404.html` when using Jekyll).
- **Git submodules:** Only **public** repositories are supported. Always use read-only `https://` URLs in `.gitmodules` (including nested submodules).
- **Jekyll (when using branch builds):**
  - Syntax highlighting uses **Rouge** (lowercase language identifiers only). Disable via `kramdown: { syntax_highlighter_opts: { disable: true } }` in `_config.yml` if using `highlight.js` or similar.
  - Always-enabled plugins include `jekyll-default-layout`, `jekyll-optional-front-matter`, `jekyll-readme-index`, `jekyll-relative-links`, `jekyll-titles-from-headings`, `jekyll-paginate`, `jekyll-github-metadata`, `jekyll-gist`, and `jekyll-coffeescript`.
  - Unsupported Jekyll plugins require either building with a **custom GitHub Actions workflow** or generating static files locally.

---

### 1.6 Unpublishing vs. Deleting a Site

| Action | Effect | How to Perform | How to Restore |
| :--- | :--- | :--- | :--- |
| **Unpublish** | Removes the active deployment (site goes offline) while keeping repo & settings intact | Repo main page → **GitHub Pages** sidebar → `...` → **Unpublish site** | Re-run the Pages GitHub Actions workflow, or re-select branch source & push a commit |
| **Delete** | Permanently removes the site/source | Delete the publishing branch, remove source files, or delete the repository | Recreate branch/repo and reconfigure Pages |

---

### 1.7 GitHub Pages Limits & Quotas

| Resource | Limit | Notes |
| :--- | :--- | :--- |
| **User/Org sites** | 1 per account | Must live in `<owner>.github.io` |
| **Source repository size** | 1 GB (recommended) | Keep large media outside repo or use Releases/CDN |
| **Published site size** | **1 GB max** | Hard cap on published site |
| **Pages artifact tar** | **10 GB max** | Single gzipped tar; no symlinks or hard links |
| **Deployment timeout** | **10 minutes** | Deployment fails if exceeded |
| **Bandwidth** | **100 GB / month** *(soft)* | Exceeding may trigger throttling, HTTP `429`, or CDN advice |
| **Builds per hour** | **10 / hour** *(soft)* | **Does NOT apply** to custom GitHub Actions workflows |
| **Acceptable use** | Static hosting only | Not permitted for sensitive transactions (passwords/credit cards) or high-load SaaS backends |

---

### 1.8 GitHub Pages Troubleshooting Checklist

1. **404 on valid route:** Check case sensitivity (Linux paths are case-sensitive), verify `index.html` exists in the published folder, and verify asset/route base paths if hosted on a project subpath (`/<repo>/`).
2. **Site didn't update after push:** Check **Actions** tab for failed runs; check workflow `paths:` filters; confirm push wasn't made by `GITHUB_TOKEN` (branch mode); clear browser/CDN cache (`Ctrl+Shift+R`).
3. **Custom domain "already taken":** Verify domain ownership under Account/Org Settings → Pages to reclaim it.
4. **HTTPS checkbox greyed out:** Check DNS with `Resolve-DnsName` / `dig`; eliminate stray `A`/`AAAA` records (e.g., parking page IPs); wait for DNS propagation; remove and re-save custom domain in Settings → Pages to retrigger certificate issuance.
5. **Linux server errors on username:** Non-alphanumeric characters in a GitHub username can break custom domain resolution on Linux clients.

---

## 2. GitHub Actions — Operational Guide

### 2.1 Core Components & When to Use Actions vs. Apps

- **Workflow:** YAML file in `.github/workflows/*.yml` (max **500 KB** per file).
- **Event:** Trigger that starts a workflow (`push`, `pull_request`, `workflow_dispatch`, `schedule`, etc.).
- **Job:** Set of steps running on the same runner VM/container. Jobs run **in parallel** by default; use `needs: [job_a]` to sequence them.
- **Step:** Either an executable shell command (`run:`) or a reusable action (`uses:`).
- **Runner:** Ephemeral GitHub-hosted VM/container or self-hosted machine.

**GitHub Actions vs. GitHub Apps:**
- Choose **GitHub Actions** for CI/CD, repository-cloned build/test/deploy pipelines, scheduled repo automation, and secret-backed CLI tasks without hosting a server.
- Choose **GitHub Apps** for persistent services, sub-second webhook reactions, stateful databases, and lightweight high-frequency API integrations on your own infrastructure.

---

### 2.2 Workflow Triggers & Filtering

```yaml
on:
  push:
    branches: [main]
    paths:
      - "src/**"
      - "package-lock.json"
      - ".github/workflows/ci.yml"
  pull_request:
    branches: [main]
    types: [opened, synchronize, reopened]
  schedule:
    - cron: "0 6 * * 1" # UTC — Mondays at 06:00 UTC (runs on default branch only)
  workflow_dispatch:
    inputs:
      target_env:
        description: "Target environment"
        required: true
        type: choice
        options: [staging, production]
        default: staging
      dry_run:
        description: "Dry run only"
        type: boolean
        default: false
```

**Operational tips:**
- **Skip a `push`/`pull_request` run** by including `[skip ci]`, `[ci skip]`, `[no ci]`, `[skip actions]`, or `[actions skip]` in the commit message.
- **Include the workflow file itself** in `paths:` if you want edits to the workflow to trigger validation immediately.
- **Scheduled workflows** run in UTC, may experience slight queuing delays during peak hours, and are automatically disabled after 60 days of repository inactivity on public repos.

---

### 2.3 Runners & Execution Environments

#### Standard GitHub-Hosted Runners (Public Repositories — Free & Unlimited)

| OS | Workflow Label(s) | CPU | RAM | SSD | Arch | Notes |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Linux (slim)** | `ubuntu-slim` | 1 | 5 GB | 14 GB | x64 | Fast lightweight container on shared VM (great for simple API/script jobs) |
| **Linux (standard)** | `ubuntu-latest`, `ubuntu-24.04`, `ubuntu-22.04`, `ubuntu-26.04` | 4 | 16 GB | 14 GB | x64 | Full VM; `-latest` points to latest stable image |
| **Windows** | `windows-latest`, `windows-2025`, `windows-2022` | 4 | 16 GB | 14 GB | x64 | PowerShell default (`pwsh`) |
| **macOS** | `macos-latest`, `macos-15`, `macos-14` | 3–4 | 7–14 GB | 14 GB | arm64 | Apple Silicon M-series runners |

*(Private repositories include monthly free minutes per plan and use standard 2-vCPU Linux/Windows VMs unless using larger runners; check Settings → Billing for quotas.)*

- Always set explicit `timeout-minutes:` on jobs (default is **360 minutes / 6 hours** on GitHub-hosted runners) so hung scripts fail fast.
- For private network access or custom hardware, use **Larger runners**, **Self-hosted runners**, or **Actions Runner Controller (ARC)** on Kubernetes.

---

### 2.4 Concurrency & Queuing

Control parallel runs of the same workflow or job with `concurrency:`:

```yaml
# Pattern A: Cancel outdated PR / build runs immediately
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

# Pattern B: Never cancel an in-flight deployment or git-pushing job
concurrency:
  group: production-deploy
  cancel-in-progress: false
```

- By default, a concurrency group allows **1 running + 1 pending** job (newer pending runs supersede older pending ones).
- GitHub Actions also supports **opt-in queuing** when you need multiple runs in a group to wait in line and execute sequentially without canceling intermediate runs.

---

### 2.5 Caching vs. Artifacts

| Feature | Dependency Caching (`actions/cache@v4`) | Workflow Artifacts (`actions/upload-artifact@v4` / `download-artifact@v4`) |
| :--- | :--- | :--- |
| **Purpose** | Reuse expensive dependencies across workflow runs (`node_modules`, `~/.npm`, Playwright browsers, Gradle) | Persist outputs after a run (logs, screenshots, build zips) or pass files between jobs in the same run |
| **Fallback safety** | Job **must still work** on a cache miss | Required output; fail explicitly with `if-no-files-found: error` |
| **Mutability** | Immutable per `key` (create a new key to update) | Immutable per artifact upload |
| **Key matching** | Exact `key` → partial `key` → `restore-keys` in order (max key length **512 chars**) | Matched by artifact `name` |

#### Caching Example
```yaml
- uses: actions/setup-node@v4
  with:
    node-version: "22"
    cache: "npm"
    cache-dependency-path: "package-lock.json"
```
Or explicit custom caching:
```yaml
- uses: actions/cache@v4
  with:
    path: ~/.cache/ms-playwright
    key: playwright-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
    restore-keys: |
      playwright-${{ runner.os }}-
```

#### Artifact Upload / Download Example
```yaml
- name: Upload test report
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 14
    if-no-files-found: error
```

---

### 2.6 Deployment Environments & Protection Rules

Attach an `environment:` to any deployment job to enable governance and deployment history tracking on the repository homepage:

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://zyne.store
```

**Protection rules you can enforce per environment:**
- **Required reviewers** (human approval gate; waits up to **30 days** before auto-canceling).
- **Wait timer** (delay before job starts).
- **Deployment branches & tags** (restrict which refs may deploy — e.g., `main` only).
- **Environment secrets & variables** (injected **only after** all protection rules pass).

---

### 2.7 Workflow Commands & Environment Files

#### Environment Files (Preferred for Outputs, Env Vars, PATH, Summaries)

- **Bash:**
  ```bash
  echo "version=1.2.3" >> "$GITHUB_OUTPUT"
  echo "BUILD_ENV=production" >> "$GITHUB_ENV"
  echo "/opt/custom/bin" >> "$GITHUB_PATH"
  echo "### Build Summary :white_check_mark:" >> "$GITHUB_STEP_SUMMARY"
  ```
- **PowerShell:**
  ```powershell
  "version=1.2.3" | Out-File -FilePath $env:GITHUB_OUTPUT -Append
  "BUILD_ENV=production" | Out-File -FilePath $env:GITHUB_ENV -Append
  "C:\tools\bin" | Out-File -FilePath $env:GITHUB_PATH -Append
  "### Build Summary" | Out-File -FilePath $env:GITHUB_STEP_SUMMARY -Append
  ```

#### Log Annotations, Grouping & Masking

| Action | Bash | PowerShell |
| :--- | :--- | :--- |
| **Error annotation** | `echo "::error file=app.js,line=10::Message"` | `Write-Output "::error file=app.js,line=10::Message"` |
| **Warning / Notice** | `echo "::warning::Message"` / `echo "::notice::Message"` | `Write-Output "::warning::Message"` |
| **Collapsible log group** | `echo "::group::Title"` ... `echo "::endgroup::"` | `Write-Output "::group::Title"` ... `Write-Output "::endgroup::"` |
| **Mask runtime secret** | `echo "::add-mask::$DYNAMIC_TOKEN"` | `Write-Output "::add-mask::$env:DYNAMIC_TOKEN"` |
| **Debug message** | `echo "::debug::Trace info"` | `Write-Output "::debug::Trace info"` |

---

### 2.8 Reusing Workflows & Custom Actions

- **Reusable workflows (`on: workflow_call`):** Share whole multi-job pipelines across workflows or repos. Called at the **job** level (`jobs.<id>.uses: owner/repo/.github/workflows/reusable.yml@v1`).
- **Composite actions (`action.yml` with `runs: using: composite`):** Share a reusable sequence of steps inside a single job (`steps[].uses: ./.github/actions/my-action`).
- **JavaScript / Docker actions:** Build custom typed actions using `@actions/core` and `@actions/github`, and publish with immutable tags/releases.

---

### 2.9 Safe Bot Commit-and-Push Pattern

When a workflow generates artifacts (e.g., screenshots, manifests) and commits them back to `main`, concurrent pushes can cause non-fast-forward rejections or `cannot pull with rebase: You have unstaged changes` errors. Use this hardened pattern:

```yaml
permissions:
  contents: write

concurrency:
  group: bot-commit-main
  cancel-in-progress: false

steps:
  - uses: actions/checkout@v6
    with:
      persist-credentials: true

  # ... generate files under target/dir ...

  - name: Commit and push changes safely
    run: |
      git config user.name "github-actions[bot]"
      git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
      git add target/dir
      if git diff --cached --quiet; then
        echo "No changes to commit."
        exit 0
      fi
      git commit -m "Automated update"
      git pull --rebase --autostash origin main
      git push origin HEAD:main
```

> **Note:** Commits pushed with `GITHUB_TOKEN` will **not** recursively trigger other `push`-triggered workflows (preventing infinite loops).

---

### 2.10 Security, `GITHUB_TOKEN`, Secrets & Hardening

1. **Least-privilege `GITHUB_TOKEN`:**
   - Set default workflow permissions to read-only in repo settings, and declare explicit `permissions:` per workflow or job.
   - Token lifetime: expires when the job ends (max **6 hours** on GitHub-hosted runners; max **24 hours** refresh window on self-hosted runners even though self-hosted jobs can run up to 5 days).
   - `GITHUB_TOKEN` actions do **not** trigger new workflow runs, **except:**
     - `workflow_dispatch` and `repository_dispatch` always trigger runs.
     - `pull_request` (`opened`, `synchronize`, `reopened`) creates runs in an **approval-required** state (a user with write access must click **Approve workflows to run**).
2. **Prevent Script Injections:**
   - Never interpolate untrusted contexts directly into `run:` shell commands (`github.event.issue.title`, `github.event.pull_request.body`, `github.head_ref`, commit messages, emails, labels).
   - **Safe pattern:** Pass values through step `env:` and reference the shell variable quoted (`"$PR_TITLE"`):
     ```yaml
     - name: Inspect PR title safely
       env:
         PR_TITLE: ${{ github.event.pull_request.title }}
       run: printf '%s\n' "$PR_TITLE"
     ```
3. **Secrets Hygiene:**
   - Anyone with repo `write` access can read repo secrets via workflows — scope sensitive secrets to protected **environments**.
   - **Never store structured blobs** (JSON, XML, YAML) as a single secret — exact-string log redaction can fail if parsed or transformed.
   - Mask dynamically generated sensitive values with `::add-mask::VALUE`.
   - If a secret leaks into logs: **delete the workflow run logs immediately AND rotate the secret**.
4. **Supply-Chain Hardening:**
   - Pin third-party actions to a **full 40-character commit SHA** (or use **workflow dependency lockfiles**).
   - Prefer **OpenID Connect (OIDC)** (`id-token: write`) for short-lived cloud credentials (AWS, GCP, Azure) instead of static long-lived secrets.
   - Use **Artifact Attestations** to cryptographically sign build provenance.
   - Avoid `pull_request_target` unless strictly necessary, and never check out and execute untrusted fork PR code with write permissions or secrets.

---

### 2.11 GitHub Actions System Limits

| Category | Limit | Threshold |
| :--- | :--- | :--- |
| **Workflow file size** | Max YAML file size | **500 KB** per file (larger files will not start) |
| **Job execution time** | GitHub-hosted runner | **6 hours** per job |
| **Job execution time** | Self-hosted runner | **5 days** per job (`GITHUB_TOKEN` refreshes max 24h) |
| **Workflow run duration** | Total elapsed time (incl. waits) | **35 days** per workflow run |
| **Environment gate wait** | Approval wait timer | **30 days** |
| **Job matrix** | Generated jobs per run | **256 jobs** per workflow run |
| **Workflow re-runs** | Max re-runs per run | **50 re-runs** |
| **Check runs** | Per check suite | **50,000** check runs |
| **Trigger rate** | Events triggering runs | **1,500 events / 10 seconds / repo** |
| **Queue rate** | Workflow runs queued | **500 runs / 10 seconds** (reusable workflow tree counts as 1) |
| **Cache key length** | `actions/cache` key | **512 characters** max |

---

### 2.12 Monitoring, Debugging & Troubleshooting Workflows

#### Enabling Debug Logs
- **One-off re-run (easiest):** Open failed run → **Re-run jobs** → check **Enable debug logging**.
- **Repository-wide (requires collaborator/write access):** Create repository variables or secrets (secrets take precedence over variables):
  - `ACTIONS_STEP_DEBUG` = `true` (verbose step execution logs)
  - `ACTIONS_RUNNER_DEBUG` = `true` (adds `runner-diagnostic-logs` folder to downloadable log archive)
- **Tool-level verbosity:** Add `npm install --verbose` or `GIT_TRACE=1 GIT_CURL_VERBOSE=1 git ...` inside failing steps.

#### Fast Failure Triage

| Symptom | Most Likely Cause | Fix |
| :--- | :--- | :--- |
| Workflow didn't trigger at all | Workflow disabled, `paths:` filter excluded changed files, `[skip ci]` in commit, or triggered by `GITHUB_TOKEN` | Re-enable in Actions tab; check `paths:`; use `workflow_dispatch` or a GitHub App/PAT if chaining workflows |
| Job fails immediately with billing/quota error | Monthly included minutes or artifact storage exhausted | Check Settings → Billing, prune old artifacts/caches, or set a spending budget |
| `git push` rejected (`fetch first`) | Another commit landed on `main` while job was running | Add `concurrency` with `cancel-in-progress: false` and run `git pull --rebase --autostash` before `git push` |
| `cannot pull with rebase: You have unstaged changes` | Unstaged tracked modifications left in working tree | Stage or discard tracked changes before rebasing, or use `git pull --rebase --autostash` |
| `actions/deploy-pages` fails with 403/404 | Missing `pages: write` / `id-token: write` permissions, wrong Pages source mode, or missing `environment: github-pages` | Verify Settings → Pages is set to **GitHub Actions** and copy the exact deploy job block from Section 1.3 |

---

## 3. Repository Notes for `zyne.store`

Current `.github/workflows/` inventory and alignment observations against current GitHub Docs:

| Workflow File | Trigger(s) | Purpose | Alignment Notes |
| :--- | :--- | :--- | :--- |
| `.github/workflows/zyne-homepage-pages.yml` | `push` (filtered paths on `main`), `workflow_dispatch` | Builds `projects/zyne-homepage`, verifies PRD markers, deploys to GitHub Pages | Currently uses `actions/checkout@v4` and `actions/upload-pages-artifact@v3`, and sets `environment: github-pages` without `url: ${{ steps.deployment.outputs.page_url }}`. Upgrading to `upload-pages-artifact@v4` (and adding `environment.url`) aligns with current GitHub Docs. |
| `.github/workflows/zyne-homepage-validation.yml` | `pull_request` (filtered paths), `workflow_dispatch` | Runs catalog migration report, full build, and strict catalog validation | Consider adding `permissions: { contents: read }` and `concurrency` (`cancel-in-progress: true`) for fast PR feedback and least privilege. |
| `.github/workflows/capture-zyne-homepage-fullpage.yml` | `workflow_dispatch` | Captures live `https://zyne.store/` responsive screenshots via Playwright, commits to `main`, uploads artifact | Already uses `concurrency` (`cancel-in-progress: false`), `timeout-minutes: 25`, `git pull --rebase --autostash`, and `upload-artifact@v4`. |
| `.github/workflows/capture-zyne-property-fullpage.yml` | Manual / property capture | Captures property listing full-page screenshots | Ensure the same `git pull --rebase --autostash` and explicit `timeout-minutes` protections are kept consistent. |

**`CNAME` note for `zyne.store`:** Because `zyne.store` deploys via a custom GitHub Actions workflow (`zyne-homepage-pages.yml`), GitHub ignores the root `CNAME` file during Pages Actions deployments. Always treat **Repository → Settings → Pages → Custom domain** (plus verified domain ownership in account settings) as the source of truth for `zyne.store`.

---

## 4. Appendix: 2-Level Source Documentation Map

### GitHub Pages (`https://docs.github.com/en/pages`)
- **Level 1:** [Quickstart for GitHub Pages](https://docs.github.com/en/pages/quickstart)
- **Level 1:** [Getting started with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages)
  - Level 2: [What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
  - Level 2: [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
  - Level 2: [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
  - Level 2: [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
  - Level 2: [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
  - Level 2: [Deleting a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/deleting-a-github-pages-site)
  - Level 2: [Unpublishing a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site)
  - Level 2: [Creating a custom 404 page](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)
  - Level 2: [Securing your GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
  - Level 2: [Using submodules with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-submodules-with-github-pages)
  - Level 2: [Troubleshooting 404 errors](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-your-github-pages-sites)
- **Level 1:** [Setting up a GitHub Pages site with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll)
  - Level 2: [About GitHub Pages and Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll)
  - Level 2: [Creating a site with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/creating-a-github-pages-site-with-jekyll)
  - Level 2: [Testing locally with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll)
  - Level 2: [Adding content](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll)
  - Level 2: [Setting a Markdown processor](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/setting-a-markdown-processor-for-your-github-pages-site-using-jekyll)
  - Level 2: [Adding a theme](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/adding-a-theme-to-your-github-pages-site-using-jekyll)
  - Level 2: [About Jekyll build errors](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-jekyll-build-errors-for-your-github-pages-sites)
  - Level 2: [Troubleshooting Jekyll build errors](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/troubleshooting-jekyll-build-errors-for-your-github-pages-sites)
- **Level 1:** [Configuring a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
  - Level 2: [About custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)
  - Level 2: [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
  - Level 2: [Verifying your custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
  - Level 2: [Troubleshooting custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages)

### GitHub Actions (`https://docs.github.com/en/actions`)
- **Level 1:** [Get started](https://docs.github.com/en/actions/get-started)
  - Level 2: [Quickstart](https://docs.github.com/en/actions/get-started/quickstart) | [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) | [Continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration) | [Continuous deployment](https://docs.github.com/en/actions/get-started/continuous-deployment) | [Actions vs Apps](https://docs.github.com/en/actions/get-started/actions-vs-apps)
- **Level 1:** [Concepts](https://docs.github.com/en/actions/concepts)
  - Level 2: [Workflows and actions](https://docs.github.com/en/actions/concepts/workflows-and-actions) | [Runners](https://docs.github.com/en/actions/concepts/runners) | [Security](https://docs.github.com/en/actions/concepts/security) | [Metrics](https://docs.github.com/en/actions/concepts/metrics) | [Billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage) | [Actions policies](https://docs.github.com/en/actions/concepts/about-actions-policies)
- **Level 1:** [How-tos](https://docs.github.com/en/actions/how-tos)
  - Level 2: [Writing workflows](https://docs.github.com/en/actions/how-tos/write-workflows) | [Reusing automations](https://docs.github.com/en/actions/how-tos/reuse-automations) | [Security](https://docs.github.com/en/actions/how-tos/secure-your-work) | [Deploying](https://docs.github.com/en/actions/how-tos/deploy) | [Creating & publishing actions](https://docs.github.com/en/actions/how-tos/create-and-publish-actions) | [Managing workflow runs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs) | [Manage runners](https://docs.github.com/en/actions/how-tos/manage-runners) | [Monitor workflows](https://docs.github.com/en/actions/how-tos/monitor-workflows) | [Troubleshooting workflows](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows) | [Administering](https://docs.github.com/en/actions/how-tos/administer) | [Support](https://docs.github.com/en/actions/how-tos/get-support)
- **Level 1:** [Reference](https://docs.github.com/en/actions/reference)
  - Level 2: [Workflows and actions reference](https://docs.github.com/en/actions/reference/workflows-and-actions) | [Runners reference](https://docs.github.com/en/actions/reference/runners) | [Security reference](https://docs.github.com/en/actions/reference/security) | [Actions limits](https://docs.github.com/en/actions/reference/limits) | [GitHub Actions Importer](https://docs.github.com/en/actions/reference/github-actions-importer)
- **Level 1:** [Tutorials](https://docs.github.com/en/actions/tutorials)
  - Level 2: [Example workflow](https://docs.github.com/en/actions/tutorials/create-an-example-workflow) | [Build & test code](https://docs.github.com/en/actions/tutorials/build-and-test-code) | [Authenticate with GITHUB_TOKEN](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token) | [Migrate to GitHub-hosted runners](https://docs.github.com/en/actions/tutorials/migrate-to-github-runners) | [Create actions](https://docs.github.com/en/actions/tutorials/create-actions) | [Publish packages](https://docs.github.com/en/actions/tutorials/publish-packages) | [Manage work](https://docs.github.com/en/actions/tutorials/manage-your-work) | [Store & share artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data) | [Containerized services](https://docs.github.com/en/actions/tutorials/use-containerized-services) | [Migrate to Actions](https://docs.github.com/en/actions/tutorials/migrate-to-github-actions) | [Actions Runner Controller](https://docs.github.com/en/actions/tutorials/use-actions-runner-controller) | [Agentic workflows](https://docs.github.com/en/actions/tutorials/develop-agentic-workflows-in-github-actions)
