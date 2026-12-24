# AGENTS.md — vs-build-planner (Vini's fork)

Canonical agent instructions. `CLAUDE.md` is a one-line `@AGENTS.md` shim; edit this file.

## What this is

A personal fork of [Danmer/vs-build-planner](https://github.com/Danmer/vs-build-planner),
a static HTML build planner for Vampire Survivors. Upstream's last push was 2024-09-15 and its
data stops at patch 1.11. Vini plays **on the phone** (mobile version). Two goals:

1. **Research layer** (`research/`): digested guides, builds, strategies and tips, current
   for the game version Vini actually plays, so he can pick a build fast.
2. **Planner** (later, optional): refresh `data.js` with content added after patch 1.11, if
   the research shows it is worth it.

Status: **POC, personal use** (spec-first exemption until it serves anyone else).

## Layout

- `index.html`, `index2.html`, `data.js`, `icons*.css`, `img/`: upstream planner, static.
- `scripts/build-data.js`: upstream generator; parses PC game files (not in the repo).
- `research/guides/<source-slug>.md`: one file per source digested.
- `research/playbook.md`: the "if you only read one thing" synthesis.
- `HANDOFF.md`: current status, next steps, decisions log.
- `quick-guide/index.html`: the live "VS quick guide" artifact; `quick-guide/test-engine.mjs` tests its pick rules.
- `quick-guide/test-camera.mjs`: tests the in-page camera (focus, lens choice); run it after any camera change.
- `quick-guide/impact.mjs` + `quick-guide/reviewed.json`: the update map and review ledger.

## Rules

- Leave upstream files untouched unless the work is the planner refresh. The `upstream`
  remote tracks Danmer's repo for merges.
- Every research note records the source URL, author, publish/update date, the game version
  it targets, and the date we read it. Flag undated or pre-DLC advice as possibly stale.
- Prefer current sources. When two disagree, keep both and say which is newer and which is
  likely right, and why.
- Note mobile differences (controls, DLC availability, performance) whenever a source assumes PC.
- YouTube: use the yt-transcript / watch skill (Webshare proxy), never raw unproxied yt-dlp.
- Summarize in our own words; do not copy whole guides verbatim.
- Quick guide changes: when anything is added (character, Arcana, item, goal, stage), run
  `node quick-guide/impact.mjs <kind> "<name>"` and go through every place it lists, then record
  the review in `quick-guide/reviewed.json`. Before publishing, both `node quick-guide/impact.mjs`
  (must print OK) and `node quick-guide/test-engine.mjs` must pass. A new goal makes every owned
  character and Arcana due for review again; that is intended.
- Upstream has no license: keep this fork personal and do not republish upstream code as ours.
