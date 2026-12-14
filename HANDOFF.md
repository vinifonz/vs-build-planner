# HANDOFF — vs-build-planner research

Status: OPEN · created 2026-12-14 · repo: https://github.com/vinifonz/vs-build-planner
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

## Decisions log

- 2026-12-14: forked upstream instead of a blank repo. The planner already models
  characters, weapons, evolutions and arcanas, and the `upstream` remote allows merging
  Danmer's updates.
