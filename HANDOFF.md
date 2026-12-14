# HANDOFF — vs-build-planner research

**Status**: OPEN 2026-12-14 — research done, data.js refresh dropped; quick guide live and tested (22 engine checks). NEXT: three-reviewer pass on the pick system · created 2026-12-14 · repo: https://github.com/vinifonz/vs-build-planner
Folder: `/home/vinifonz/Projects/vs-build-planner` (laptop). Read `AGENTS.md` first.

## Research kickoff

Goal: give Vini (plays Vampire Survivors on his phone) a current, trustworthy playbook of
builds, strategies and tips.

1. Check the game's current version and the mobile version's DLC/content parity with PC
   (official site, Steam news, app store notes). Record it at the top of `research/playbook.md`.
2. Run three researcher subagents in parallel (strong model, brief via subagent-brief), each
   writing only its own files:
   - **A · Seed guide:** digest https://steamcommunity.com/sharedfiles/filedetails/?id=3221409140
     into `research/guides/steam-3221409140.md`: author, dates, version targeted, every build,
     strategy and tip, and what is now stale.
   - **B · Newer guides:** find better and more recent guides (Steam guides sorted by recent
     and top-rated, the community wiki, r/VampireSurvivors, YouTube via yt-transcript). Rank
     the best 5 to 8 by recency and quality and digest each into `research/guides/<slug>.md`.
   - **C · What changed since patch 1.11:** DLCs, characters, weapons, evolutions, arcanas
     and balance changes after 1.11 (this repo's `data.js` stops there), plus current meta
     picks, into `research/guides/post-1.11-changes.md`.
3. Verify a sample of each agent's claims against its cited source, then write
   `research/playbook.md`: unlock and power-up priorities, beginner to endgame builds
   (character, weapons, passives, evolutions, arcanas), per-stage tips, gold and unlock
   farming, and mobile notes. Each claim cites its guide file.
4. Ask Vini whether refreshing the planner's `data.js` is worth it (2C feeds this).
5. Commit and push; update Status and the Decisions log below.

## Status (2026-12-14)

- Done: `research/playbook.md` plus 11 notes in `research/guides/` (seed guide, 8 newer guides
  ranked in `INDEX.md`, `post-1.11-changes.md`). Versions verified by us: PC, Android and iOS
  all on 1.16.111; Apple Arcade "Vampire Survivors+" on 1.17.121.
- Sampled claims checked against live sources: seed guide title, dates, Wicked Season and
  Inverse advice; Neon cheat-sheet dates; PocketGamer date, version and Ambrojoe tip.
  Not confirmed: Neon's Bloodmoon recipes (images, not page text).
- Vini plays on **Android** (free app). He disliked the planner and asked for a quick in-run
  helper instead: `quick-guide/index.html`, published as a private claude.ai artifact
  (https://claude.ai/artifact/2T8PJbJXBDokW4c3BKmPbD, slug 0bbf070e-734d-46d8-9f2b-6935698e7818,
  `sample` capability with images). Republish from that file with publish_files.
- Vini's save (his screenshots, 2026-12-14): owns ALL 8 DLCs; every PowerUp bought except
  Curse; 1,245 gold. Owned characters: Antonio, Imelda, Giovanna, Poppea, Mortaccio, Cavallo,
  Crewmate, Impostor. Buyable: Pasqualina, Gennaro, Arca, Porta, Poe, Clerici, Dommario,
  Krochi, Ghost. Still locked: Christine (so no Wicked Season yet), Concetta, Sigma, Sammy.
  The page now defaults to all DLC ticked.
  Stages open: Mad Forest, Inlaid Library, Dairy Plant, Gallo Tower, Il Molise, Green Acres,
  Bone Zone, Whiteout, Mt. Moonspell, Red Moon Manor, Lake Foscari, Polus Replica, Neo Galuga,
  Castlevania. Toggles: Hyper, Hurry (on), Arcanas. No Limit Break or Inverse toggle yet.
- Run log (2026-12-14): the page declares `db` + `assets` + `sample`. Collections: `runs`
  (stage, character, started, result, endTime, notes) and `picks` (runId, at, answer, pick,
  verdict followed/other, other, assetId = screenshot). Review: db_query slug
  0bbf070e-734d-46d8-9f2b-6935698e7818 on `runs` ordered -started and `picks` where runId;
  read_asset with assetId to see a screenshot. Look for verdict "other" first: those are
  the picks Vini overrode, the best signal for fixing the prompt in `quick-guide/index.html`.
  Picks are decided in code (`/*ENGINE*/` block); Claude only reads the screen. Test every
  engine change with `node quick-guide/test-engine.mjs` and add the real screen as a case.
- Quick guide state (main 8783c0b, artifact version 1797274260-036f): screenshot reading WORKS on
  his phone (12+ real picks logged in run 46c6a610, Gallo Tower / Poppea). Engine fixes from that
  run: run inventory from earlier screens (stops icon misreads, e.g. Song of Mana read as Magic
  Wand), owned weapons ordered by evolution readiness, Pentagram unlock goal (to level 7, off via
  "Christine unlocked" tick in My setup) that never drives partner-passive picks, free-passive-slot
  and Skip fallbacks, strong new passives (PREF list) beat weak owned ones, verdict inferred when
  the next screen shows the pick owned, "Copy for Claude" button. `node quick-guide/test-engine.mjs`
  = 22 checks, all built from real screens; each fix was proven to fail its check when removed.
- Known limits: the engine knows only RECS recipes and a hand-made passive list (PASS, PREF);
  no Arcana, chest or merchant logic (falls back to Claude's own pick); START main weapons only
  for the 6 owned base characters; Mannajja recipe is from model knowledge, not a cited source.
- Gaps: no Bloodmoon tier list, no current Arcana ranking, Reddit blocked, YouTube dates
  unreadable.

## NEXT: three-reviewer pass on the pick system

Vini asked (2026-12-14): run the quick guide "through Fable, Astra and Neon for an ultimate
improved system". Scope is `quick-guide/index.html` (prompt + `/*ENGINE*/` block) and
`quick-guide/test-engine.mjs`, judged against the real run log.

1. Read the run log first (db_query `picks` where runId 46c6a610-8811-4f60-b1df-2a3c941fd5a9,
   plus any newer run) so every reviewer gets real screens, not invented ones.
2. Write one read-only brief (subagent-brief) with the goal "find where the pick rules give a
   wrong or weak pick for a phone player, and what to add", the 22 test cases, the known limits
   above and `research/playbook.md` as the game-knowledge source. Dispatch in parallel:
   - **Fable**: the `consultant` agent (design of the rule order and the inventory model).
   - **Astra**: Codex `-m gpt-6-astra` via the `second-opinion` agent (rule bugs, edge cases).
   - **Neon**: Gemini 4 Neon medium per `~/.claude/reference/review-dispatch.md` (reviewer).
3. Verify each finding against the code and a real screen before acting; turn each accepted
   one into a failing test case first, then fix, then prove red-without-fix as before.
4. Republish with publish_files (slug above, base_version from get_artifact), `wt done`, and
   update this Status.

## Decisions log

- 2026-12-14: forked upstream instead of a blank repo. The planner already models
  characters, weapons, evolutions and arcanas, and the `upstream` remote allows merging
  Danmer's updates.
- 2026-12-14: version check folded into agent C instead of a separate step, then verified
  by us against the Steam news API and App Store lookup.
- 2026-12-14: Reddit skipped (blocked to curl and fetch tools); would need a logged-in
  browser or API credentials.
- 2026-12-14: planner `data.js` refresh dropped. Vini disliked the planner; replaced by the
  phone quick guide (screenshot of the level-up screen to Claude, evolution search, builds).
- 2026-12-14: picks moved from the prompt into deterministic code; Claude only reads the screen
  as JSON. Reason: prompt-only rules kept giving inconsistent picks (Knife, Hollow Heart,
  Attractorb misses); code rules are testable against real screens.
- 2026-12-14: Pentagram kept only as an unlock goal (Christine, then Wicked Season); it is
  excluded from evolution planning until Vini ticks "Christine unlocked".
