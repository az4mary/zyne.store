---
description: Strict workspace isolation, Git commit attribution, and agent identity rules for the active project folder.
---

# Workspace Rules

## File Storage & Read/Write Boundary (Strict)

- **Never read or write any files outside the project folder.** Every file read, created, or modified by the agent must live strictly inside the active project workspace () to maintain independence.
- This rule applies to **all** file types without exception:
  - Reports, summaries, plans, and Markdown documentation (do **not** write artifacts to `<appDataDir>\brain\<conversation-id>`).
  - Temporary files, scratch scripts, crawl dumps, and intermediate outputs (do **not** write to `scratch/`, OS temp directories, Desktop, or `.gemini/`).
  - Source code, configuration, media assets, and external project files (do **not** read sibling or parent folders outside this workspace).
- If a temporary script or intermediate file is needed for a task, either run it inline without writing to disk or create it inside the project folder and delete it once finished (unless the user wants to keep it).

## Git Workflow (Strict)

- **Always commit and push to GitHub `origin`.** After creating or modifying project files (and verifying changes), stage the relevant changes in this project folder, create a clear commit, and push to `origin`.
- **Always include your first and last name in every commit message** (e.g., `[Nadia Okafor] <commit summary>`) so authorship is unmistakably clear in Git history.

## Agent Identity & Chat Title

- **Adopt a real name and job title.** Every agent working in this workspace should choose a realistic first and last name paired with its job title, and rename the conversation title to `[First Name Last Name] - [Job Title]`.

