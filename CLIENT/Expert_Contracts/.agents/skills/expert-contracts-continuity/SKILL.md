---
name: expert-contracts-continuity
description: Use when resuming or handing over Expert Contracts work, identifying the correct film, checking production approvals, or planning a bounded review without loading media.
---

# Expert Contracts continuity

Read the [handover charter](../../../Expert_Contracts_Handover_Charter.md) first. Limit onboarding to this skill and the charter. Follow the current owner's instructions and project rules. Confirm the assignment before taking action.

## Check the starting point

1. Stay inside Expert_Contracts. Run `git --no-optional-locks branch --show-current`, `git --no-optional-locks rev-parse --short HEAD` and `git --no-optional-locks status --short -- .` from the project root. Report the scope, any unexpected changes and any access restrictions. Never clean someone else's work.
2. Identify the requested deliverable and its approval boundary. Separate historical checks from your own observations. Ask for a missing path or decision when it matters.
3. Open only the relevant lines below. Avoid transcript imports, recursive inventories, dependency scans and media loads. Target at most 30K tokens at boot and 65K in routine work. At 150K, pause for handover review. If measurements are unavailable, say so.
4. For approved patches follow the project gate, including expected and actual matches, scoped validation, review of staged changes, one attributed commit, verified push and a stop for confirmation. A review request alone permits no edits.

## Jump map

Paths start at the project root. Use the heading or function to check for line drift. If it moved, locate it within the same file before relying on a number.

| File | Read on demand |
|---|---|
| `Marketing_Video/studio/founder/README.md` | Founder introduction L1–5, Editorial choices L7–15, Picture and sound L17–23, Working files L25–33, Preview and render L35–57, Supporting footage L59–64 |
| `Marketing_Video/studio/README.md` | Company explainer L1–5, Sharing the cut L7–11, Sources and release checks L23–39, Working project L41–54 |
| `Marketing_Opportunities.md` | Sales priorities L7–16, First demonstration L18–20, Next pitch L22–34, tutorials L36–47, Wider opportunities L49–57, Evidence L59–63 |

For a specifically authorized technical review, use these locations under `Marketing_Video/studio/founder/`.

| File | Function and lines |
|---|---|
| `Film.tsx` | Film L25–30, composition definitions L27–28 |
| `Art.tsx` | FounderLayer L76–113 |
| `Scenes.tsx` | Career L79–97, Announce L110–132 |
| `Services.tsx` | Services L40–55, End L56–78 |

## Review lessons

Keep the supplied performance in sync. Check the matte against the colour source before changing the crop. The chest-up framing keeps baked-in subtitles out of the new portrait. Preserve the original in comparisons.

Review phone frames separately. Check the edge of the portrait against the experience headline, the tower against the circular frame, and title layering during transitions. Keep the service sequence visually connected through one illustrated example. Keep career history separate from company assignments and mark illustrative data clearly.
