# HANDOFF — vs-build-planner research

**Status**: OPEN 2027-01-01 — 15/22 Arcanas and 38 characters owned; quick guide live (artifact version 1798847387-f339; 225 engine checks, 21 camera checks). Next goal for Vini: the seven level-50 Arcanas. Game is on 1.17. NEXT: after his next play session, run "Standing: review new runs".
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
- Three-reviewer pass (2026-12-14, commits a3b5f37 + 5a6465f, artifact 1797275666-725d): Fable
  (consultant), Codex gpt-6-astra and Gemini 4 Neon medium (agy-review --lane alt --author claude)
  reviewed the engine against the real run; all three named the ownership model as the root
  cause. Rewrite: read weapons kept unless they contradict history 1:1; New! cards override
  history; evolved weapons replace their base; non-recipe weapons (EXTRA_W) count; reader
  passives filtered to known names, a New! passive card proves a free slot; one ranked passive
  list RANK (Empty Tome, Torrona's Box first); last free slots reserved for missing partners
  (max 2); evolution-ready weapon first; Gatti Amari never auto-evolved; Skip/Reroll respect the
  reader's `controls` counts and the ladder never returns empty; taken-pick inference needs a
  card level rise (`inferTaken`). Tests: 53 checks incl. a 14-screen replay of run 46c6a610;
  every new check was shown to fail on the previous engine. Codex final verdict: ship with
  fixes, both fixes applied and tested.
- Ground-truth correction: in run 46c6a610 the red book in the passive row was Empty Tome, not
  Pummarola (the reader called it "Pummarola" at 11:09 and "Tome" at 11:57).
- Run 46c6a610 (Gallo Tower, Poppea) ended Cleared 2026-12-14. Pentagram reached level 8 at
  12:29, so Christine may be unlocked: ask Vini, then he ticks "Christine unlocked" in My setup.
  Its 16:47 and 18:08 Skips came from the pre-fix engine; both screens are now tests.
- Vini unlocked Christine and Concetta (2026-12-14). Christine = Pentagram (seen on her 00:00 screen, run ddba995e). Concetta still unknown: add her weapon from
  her first logged level-up screen, never from memory.
- Known limits: the engine knows only RECS recipes, EXTRA_W and the RANK passive list;
  no Arcana, chest or merchant logic (falls back to Claude's own pick); START main weapons only
  for the 6 owned base characters; Mannajja recipe is from model knowledge, not a cited source.
- Gaps: no Bloodmoon tier list, no current Arcana ranking, Reddit blocked, YouTube dates
  unreadable.

## Done: unlock plan (2026-12-14)

Goals tab in the guide: Krochi, Clerici L50 (Divine Bloodline), minute 31 in Dairy Plant / Inlaid Library /
Mad Forest (SOS, Disco, Mad Groove), Gallo Tower L80 (Cappella Magna, Great Gospel = Limit Break), Sammy,
kill the Reaper (Red Death), 10 relics + Directer "Too Easy" (Gracia's Mirror = Inverse), Collection (Queen
Sigma). Ticks are saved in the phone's localStorage (`vsqg-goals`), so Claude cannot see them: ask Vini.
When he unlocks a new Arcana, add it to OWNED_ARC (and ARC_LIST/ARC_ORDER if missing) in quick-guide/index.html.

## Done: audit of the Poppea Mad Forest r31 run (2026-12-15)

Run `7d05e95b-624b-474b-9d83-f959b79f5072` (Arcanas Wicked Season + Boogaloo of Illusions, died 30:05). All 40 logged picks
were replayed through the current engine with the inventory of earlier picks (script pattern: load RECS + ENGINE like
test-engine.mjs, ctx {objective:"r31", inv, goalsDone:true, arcanas from the run doc}).
- Same answer today: 30 of 40. Different because of fixes made during the run: Cross/Fire Wand openers (weapon scoring),
  Duplicator lv2 at 06:04 and 06:46, Candelabrador with Boogaloo at 12:05/12:11, Armor and Tirajisú instead of Skip/Reroll.
- New miss, fixed: 16:06 Limit Break took Thunder Loop Might +0.5% over Heaven Sword Crit +2.5%. Heaven Sword can crit
  (data.js: "Evolved Cross. Can deal critical damage."), so it joined the crit list; the Might reason no longer says
  "comes last" when Might is the pick.
- Not misses: Laurel 7 is its max for Crimson Shroud (wiki Reaper page). Pentagram, the 6th weapon, came from an unlogged
  screen; today's engine would not take it (Armor, Laurel level or Clock Lancet win instead). The 04:48 "Prismatic Missile"
  misread is caught by the replay (inventory knows Lightning Ring). Limit Break cards on Cross/Lightning Ring before they
  evolved were forced: every card on those screens was on a weapon still to evolve, and skips were gone.
- Open judgement calls, left as is: at 00:21 the engine now prefers Fire Wand over Cross for coverage; with one passive slot
  left, Armor (r31 boost) beats Candelabrador (Boogaloo boost).

## Done: Kill the Reaper (Red Death) goal (2026-12-16; Vini already owns Red Death, no OBJ entry needed)
Vini asked if a video is worth trying: https://youtu.be/aGgxqDWT4po (transcript fetched with yt-transcript 2026-12-16;
re-fetch it, do not trust this summary alone). Goal: kill one Reaper to unlock Mask of the Red Death. He owns Clerici.
Video method: refund PowerUps and skip Magnet, Growth, Curse; stay at level 2 until 30:00 (Reaper HP is about 655,350 per
player level, matches the playbook); Clerici on the library stage (Inlaid Library); Rune Tracer on the first level-up or
restart; Clock Lancet freezes the Reaper; avoid Lightning Ring, Fire Wand, Axe, Skull O'Maniac (they miss the main
Reaper / add HP); suggested extras Knife, Bone, Candelabrador, Duplicator (or Magic Wand, Cross, Tiragisu, Clover);
note where the red XP gem (merged XP) is and grab it at 30:00 to jump 100+ levels. Unverified: what "frantic mode" is;
the 4+4 core build is only shown on screen (watch it with the watch skill to read the icons).
Do:
1. DONE 2026-12-16: notes in research/guides/yt-aGgxqDWT4po-red-death/, playbook "Unlock Red Death" bullet. Watch the video with the `watch` skill; read the core build icons and the "frantic" setting; check claims against
   the wiki (Mask of the Red Death unlock, Reaper HP scaling, red gem) and note them in research/playbook.md with sources.
2. Ask Vini whether he wants it as a guide goal. If yes: add an OBJ entry ("Kill the Reaper (Red Death)") with want,
   avoid, kit and tip, plus a "stay low level" rule (skip XP passives, prefer Skip over levelling when allowed?) only if
   the engine can express it; failing tests first, then fix, browser tests, publish, handoff status, commit, wt done.

## Standing: review new runs (after every play session)

1. db_query `runs` (-started) and `picks` for runs newer than 7d05e95b (Poppea Mad Forest r31, audited 2026-12-15); read_asset the
   screenshot of every pick with verdict "other" or an obviously wrong answer.
2. Each real miss becomes a case in `quick-guide/test-engine.mjs` (fails first), then the
   engine fix, then `node quick-guide/test-engine.mjs`, then publish_files (base_version from
   get_artifact).
3. START now covers every character on the select screen (2026-12-14); add others from a real screen.
Arcana screens and multi-passive max recipes (Clock Lancet = no early plan) are handled since 2026-12-14;
merchant screens still fall back to the reader's own pick.
4. Since 2026-12-16 (Vini: "the goals must be forming crimson shroud and infinity corridor, so its ingredients are
   paramount"), r31 puts Laurel, Metaglios, Clock Lancet, Silver Ring and Gold Ring before the main weapon and keeps
   slots for them (rings only once Clock Lancet is owned, until 20:00).
5. Reaper kit confirmed 2026-12-16 (Vini cleared minute 31 in Mad Forest with Poppea): owned Metaglios
   level on level-ups, Crimson Shroud formed, Clock Lancet (evolved to Infinite Corridor) froze the Reaper.

## Done: three-reviewer pass on the pick system (2026-12-14)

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
- 2026-12-16: Picture memory. Android closed the guide while the camera app was open ("memory" message). Found a
  leak: every picture of the run stayed in memory (blob URLs never released; 5 pictures = 5 kept, now 1). The page now
  shows only the small copy, frees the decoded photo and canvases right away, and drops the old picture before the
  camera or gallery opens. Browser check: tools in uxtest/mem.cjs. Artifact 1797455857-02b8.
- 2026-12-16: Vini cleared Dairy Plant minute 31 with Red Death (killed the Reaper) and unlocked XX Silent Old
  Sanctuary. Added to OWNED_ARC (8/22), ARC_LIST, ARC_NUM (XX) and ARC_ORDER last for every goal (it pays only for
  empty weapon slots; the engine fills 6). Ledger entry, 5 new checks (4 red on the old guide), unlock step "sos"
  marked done in prefs/goals. Artifact 1797455857-02b8.

- 2026-12-16: Audit of run f72ff92a (Red Death, Dairy Plant, r31, Wicked Season, Died 21:20 on revivals; 11 pictures, none between 09:06 and the end). Passives were Spinach, Clover, Empty Tome, Attractorb, Crown: no Armor, Hollow Heart or Pummarola, no Metaglios, no rings. Fix: r31 boost list now ends with Armor, Hollow Heart, Pummarola, so defense beats Spinach and Wicked Season's Crown (test from the 02:44 screen, red before). Results screen now opens End run filled in: time, suggested result (Cleared at 31:00+ on r31, else Died), and level/kills/gold read from the screen in the note; the answer adds how short of 31:00 and which Reaper kit items were missing. Vini still taps the result.

- 2026-12-16: Audit of run 041db65d (Red Death, Inlaid Library, r31, Wicked Season, Cleared 31:00; 29 screenshots). Crimson Shroud formed by 17:01; Clock Lancet still unevolved at 18:58 with both rings owned (Infinite Corridor not seen). Two real misses fixed: (1) a Limit Break photo showing only the RANDOM buttons got "PICK: RANDOM always" from the reader fallback; now "Retake the picture" (test added, red before). (2) The end Results screen got "Next page arrow"; the reader now has a "results" screen and the guide says "Run over: tap End run". The Next line now shows only on level-ups.

- 2026-12-16: Build panel "Look for" row (Vini asked): the missing half of each evolution already started. Owned weapon: its passive(s), weapon closest to level 8 first, two-part evolutions included (rings, Metaglios). Owned passive: the weapon that uses it. Capped by free slots, at most 5 chips with icons.

- 2026-12-16: Build panel. During a run the guide shows the build like the game inventory: 6 weapon and 6 passive slots with icons, level number and pips, MAX, EVO (evolved) and READY (level 8 plus its passive owned: open a boss chest). Source: the latest screenshot's icon rows, levels from every screen of the run. Icons come from the upstream planner (game art, no license; the artifact stays private) via `node quick-guide/make-icons.mjs` into `quick-guide/icons.css`, now a second artifact file: publish index.html and icons.css together. Items without an icon show two letters.

- 2026-12-16: Start run and End run now clear the last answer, the screenshot and the saved answer (Vini: they stayed across runs). A read still running when the run changes is dropped instead of showing later. Browser test: scratchpad uxtest/reset.cjs (old build kept the answer after end, start and reload).

- 2026-12-16: Screenshot restarts. Fix receipt: symptom, the page restarts after a picture is sent and never reads it. Cause found: the resume-after-reload path rebuilt the saved photo with fetch() of a data: URL, which the artifact security policy can block, so it failed silently (old build shows a blank answer in the browser test with data: fetch blocked; new build answers). Fix: decode the saved photo with atob, no fetch. Also new: a flag set when the gallery or camera app opens; if the page restarts before the picture arrives (Android freeing memory), the page now says so instead of showing nothing. Test: scratchpad uxtest/reload2.cjs. Caveat for agents: publishing a new guide version while Vini plays can reload his open page; avoid publishing mid-run unless he asks.

- 2026-12-16: Update map. Vini asked for a deterministic way to know what else to update when something is added. `node quick-guide/impact.mjs <kind> "<name>"` prints the checklist of tables for a character, Arcana, item, goal or stage, plus every line that names it; `node quick-guide/impact.mjs` checks links between tables and fails until every owned character and Arcana is reviewed against every goal (ledger `quick-guide/reviewed.json`). The first run found Lost & Found's "never suggest" lived only in a comment (now in the ledger) and led to Red Death joining the strongest-build list (#2). Rule is in AGENTS.md.

- 2026-12-16: Red Death added to the "Survive to 31:00" character suggestions, second after Poppea (Poppea has the proven clear in his log). Reason: fastest character to outrun the Reaper, and his starting Death Spiral needs no Candelabrador, leaving a passive slot for the Metaglios and rings. Vini asked why he was missing; he had only been added to the gold list.
- 2026-12-15: run log folds into a closed "Last N runs" box (stays open across reloads once opened). Goal ticks now also save to db doc prefs/goals ({done,at}); the page loads them on open (db wins, else it uploads the phone ticks). Read them with db_query collection "prefs". Browser tests: uxtest/log.cjs, gs.cjs.
- 2026-12-15: lists collapse (Vini: "lists are too long"): Builds, Tiers, Goals, Stages cards are <details class="card">; only the next unticked goal starts open; recipe list folds under "All N recipes" until a search. Browser test: /tmp/.../uxtest/col.cjs; o.cjs now clicks Play this via JS since its card may be closed.
- 2026-12-15: Yellow Sign route added as a Goals card before Limit Break (Moongolow eclipse with an eligible character, Hyper off, kill Moon Trinacria at 14:00, Holy Forbidden east path before 1:35). Vini believes he never played it; asked whether Moongolow is unlocked.
- 2026-12-15: reviewed Christine runs (Gallo Tower died; Cappella Magna died 29:33, level 165, opened Zi'Assunta's coffin; Zi'Assunta bought/playable, added to OWNED_CHR). Fix: a new weapon the game marks "evo:" whose partner passive is owned is now taken at 4-5 weapons even with a free passive slot (Gallo 10:36 Cross was skipped twice, then taken anyway); without the game's evo label the 4-weapon default stays. Corrected: Great Gospel/Limit Break needs the Yellow Sign; The Ender forms at 30:00 from five reapers, 90 s damage shield [wiki Great_Gospel, The_Ender, read 2026-12-15].
- 2026-12-15: goal-based character suggestions (OBJ_CHR, filtered by OWNED_CHR; update OWNED_CHR when Vini buys
  characters). Reasons come from his run log (Christine L145+ clear, Poppea Gallo clear) and wiki starting kits.
- 2026-12-15: run objectives (Vini: "select an objective and the strategy would adapt"). OBJ table in the engine:
  strong / r31 (want Laurel + Clock Lancet, boost Spellbinder, Tiragisu, Empty Tome, Armor; avoid Skull O'Maniac,
  Torrona's Box) / lvl (Crown, Attractorb) / gold (Stone Mask, Attractorb). Run form has a goal select (saved in the
  run doc as `objective`); Goals cards have "Play this" (PLAY map: goal -> objective, stage, character).
  Gallo/Divano not on Vini's screens, so minute-31 goals default to Poppea.
- 2026-12-15 save (Vini's character screen): 129,090 gold. Owned: Poppea, Christine, Concetta, Giovanna, Cavallo,
  Clerici, Krochi, Crewmate, Impostor. Unlocked not bought: Arca, Porta, Lama, Poe, Dommario, Mortaccio, Ramba,
  O'Sole, Engineer, Ghost. Locked: Pugnala, Sammy, Rottin'Ghoul, Shapeshifter, Guardian, Scientist, Horse, Bill,
  Lance, Ariana, Lucia, Brad. Gallo and Divano rows not seen yet (asked).
- 2026-12-15: run review (Poppea and Impostor, Dairy Plant): run bar fix confirmed working in real use. inventory()
  now keeps maxW/maxP (slot counts never drop in a run). Green reaper = The Stalker (Dairy Plant tip added).
  START now has all 63 characters (wiki character pages, read 2026-12-15; Impostor = Sharp Tongue); starting
  weapons count as known weapons in reg(); charMain matches the longest name; norm() strips accents.
- 2026-12-14: run bar rebuilt (renderRun now idempotent per run; one-tap Died/Cleared/Quit; inline #runMsg).
  The old bar re-rendered after every pick and closed the End form (reproduced with Playwright + fake db,
  scratch test only). Minute-31 goals now carry the Poppea Laurel + Clock Lancet + Tirajisú recipe (2022 Steam
  evidence, unverified for 1.16); Krochi dropped as a long-run pick after Vini's try. Open question: does Vini own
  the Yellow Sign (Crimson Shroud route)?
- 2026-12-14: unlock facts re-sourced from vampire.survivors.wiki (researcher, then a second fetch). Corrected
  playbook: Krochi = 100,000 total kills (not "survive 20 min"); Inverse = Gracia's Mirror from the first Directer
  talk, no fight; Limit Break = Great Gospel relic dropped in Cappella Magna, which opens at Gallo Tower L80.
- 2026-12-14, tiers (Vini asked for insights and tiers to decide smarter): the engine now (1) prefers S-tier
  evolutions among new weapons after "evo:"/owned-partner weapons, (2) picks Arcanas on Arcana screens by
  ARC_ORDER (S Arcanas of steam-3221409140, then Boogaloo, Sapphire Mist, Sarabande), (3) moves an active Arcana's
  own items (icons the game shows on the card) to just after Empty Tome in the passive ranking, and (4) in the
  no-skip fallback prefers a passive when a slot is free, then an S-tier weapon. Run Arcanas come from the run's
  Arcana screens or the player note. A Tiers tab shows the lists. Tiers are 1.13-era sources; Bloodmoon unranked.
- 2026-12-14, Concetta run 329c4d84 review: the reader called Cross "King Bible" and, prompted by our evolved-name
  hint, Magic Wand "Holy Wand" at 02:45, so the guide took Spinach over Clover although the game itself marked
  Clover with "evo:" (Cross's partner). Fix: the reader returns evo:true per card; a New! passive with evo wins as a
  partner, and evo counts as an owned partner for new weapons. Before 10:00 an evolved name in the rows maps to its
  base (no boss chest yet). The evolved-name hint now applies only past 10:00. Android also killed the game when
  switching to the browser (run 3a1930ff); advised app lock, unrestricted battery or split screen.
- 2026-12-14, Concetta 00:23 (Dairy Plant): the reader named only Shadow Pinion though Cross sat in slot 2, so the
  guide said "you only have 1 weapon" and picked Clock Lancet. Fix: the reader also returns weaponCount and
  passiveCount from the centre inventory panel; the engine trusts the larger of names and counts, and a count rising by
  one after a New! pick infers it was taken. Recipes needing two maxed passives (Clock Lancet) are no early plan.
  Shadow Pinion + Wings = Valkyrie Turner added from game knowledge (unconfirmed by our sources).
- 2026-12-14, Christine run ddba995e review: Vini rarely taps "Took it", so ownership came only from cards
  shown at a level and the inventory stayed nearly empty (Axe, Knife, Candelabrador, Bracer unknown). Fix: a New!
  pick counts as taken when it appears in the next screen's icon rows and was not there before (a name already
  in the rows is a misread, as in the real Poppea 08:51 case), and the page now infers before deciding. Passives
  get the same 1:1 misread swap as weapons. The reader is told the evolved names of the run's weapons (Death
  Spiral and Thousand Edge were read as Whip, Bow, Lightning Ring). Kept the 4-weapon cap: 12:35 is now Skip,
  though Vini took a 5th weapon (Magic Wand) and still cleared; revisit if more runs show a 5th weapon helps.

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
- 2026-12-14: engine ownership rebuilt around a 1:1 misread swap instead of "history must
  confirm every weapon". Reason: Vini skips screenshots of obvious picks, so history is always
  partial; all three reviewers reproduced weapons being dropped and a 5th weapon suggested.
- 2026-12-14: one ranked passive list replaced the PREF/owned/new tiers, and free passive slots
  are reserved for missing evolution partners (capped at 2) so filler cannot lock out an
  evolution.
- 2026-12-15: Vini got the Yellow Sign with Clerici. Holy Forbidden is selectable directly from the stage list (2:00 limit, +25% move), no Moongolow pre-stage needed. Goal 'yellow' ticked in prefs/goals. Next goal: Cappella Magna to 30:00, kill The Ender, take the Great Gospel (Limit Break).
- 2026-12-15: Vini also plays on a second phone. Added a 'Photo of other phone' button (input capture=environment opens the camera). The read prompt says the image is a tilted camera photo and to use 0 for unreadable labels; photos shrink to 1800 px instead of 1280. Artifact 1797357649-d428.
- 2026-12-15: Limit Break unlocked (Poppea cleared Cappella Magna). Goal 'cappella' ticked in prefs/goals. Advice given: Limit Break on for clears and minute-31 runs, off for gold farming (it replaces level-up coin bags and chicken; evolving a limit-broken weapon resets its extra stats) [wiki Limit_Break, read 2026-12-15].
- 2026-12-15: Limit Break picks (decideLimit). Order: Amount > Area/Duration (aura, zone, orbit weapons) > Speed/Pierce (projectiles) > Might (only +0.3-1% a pick); main weapon +3; a weapon that will still evolve is ranked last because evolving wipes the bonus (safe when its partner is missing and passives are full); never tap RANDOM; gold runs told to turn Limit Break off. Sources: wiki Limit_Break (rev 2026-07-27), GameRant 2022, Steam threads 2022-2024 (lag from big Area).
- 2026-12-15: Photo button opened the front camera on his Android (the camera app ignores capture=environment). Added an in-page viewfinder via getUserMedia facingMode exact environment, falling back to the camera app. Not verified on his phone: the artifact iframe may block camera access, in which case the fallback runs. Artifact 1797369547-9af0.
- 2026-12-15: Vini: the guide always picked Knife among new weapons and did not explain. Cause: ties among S-tier evolutions fell to RECS order. New weapons are now scored: evolution partner owned +4, partner in the top-6 passives +1, S tier +2, fills a coverage gap +2 (COVER: up/down, sides, ahead, nearest, screen, close; Whip counts as covering ahead), weapons that fire only where you face -1 (phone), Arcana synergy +2, close defense +1 on r31. The answer lists reasons and a second choice. r31 keeps 2 weapon slots for Laurel and Clock Lancet; with 2+ weapons and no new weapon above 0, Skip. Coverage tags are our own judgment from how each weapon fires, not a sourced tier list. Artifact 1797369757-1528.
- 2026-12-15: Photo button still opened the selfie lens on his phone. Now: after camera permission, enumerateDevices and switch to the lens labelled back/rear if the stream is the front one; Flip button cycles lenses; video.play() is no longer awaited (it can hang). Tested with a fake front-first phone; not yet confirmed on his device. If his phone shows the Android camera app instead of the page's Cancel/Flip/Take photo view, the artifact frame blocks camera access and only flipping inside the camera app helps. Artifact 1797370378-8413.
- 2026-12-15: Vini: take the evolution passive when it shows, weapon levels come back often. Partner passives (and evo-labelled passives) now rank above main-weapon levels, except before 2:00 while the main weapon is level 3 or lower. Camera issue was his phone, resolved. Open check: Poppea Mad Forest 04:48 live answer kept a misread 'Prismatic Missile' (really Lightning Ring) and advised Crown for Luminaire; a replay with the run's picks drops it correctly, so the live inventory differed. Recheck on his next screens. Artifact 1797370588-4657.
- 2026-12-15: Reviewed Poppea Mad Forest r31 (05:25-~07:30). Two misses: Clover lv5 (06:04) and Crown lv3 (06:46) beat Duplicator lv2. Wicked Season's items now rank after the top three passives (Empty Tome, Torrona's Box, Duplicator); other Arcanas keep the boost to just after Empty Tome (Boogaloo + Candelabrador is a damage engine, tested). Artifact 1797371112-6ae0.
- 2026-12-15: First real Limit Break screens (Poppea Mad Forest 12:45) read and decided correctly: Song of Mana Area (can no longer evolve) over pending-evolution Knife; Lightning Ring Area with the reset warning. Same run, two bugs fixed: a passive slot was kept for Skull O'Maniac although r31 avoids it (two skips and a reroll wasted; avoided partners now drop out of the plan), and the reader's 'Tirajisú' did not match Tiragisú (norm alias). Artifact 1797371703-97e8.
- 2026-12-15: Vini: the page sometimes reloads after a photo and shows no answer. Likely causes: our own publishes (open pages move to a new version at a quiet moment; we published ~8 times during his run) or Android killing the app while the camera is open. The page now keeps the photo in localStorage (qg_pending) while reading and re-reads it once after a reload; the last answer (qg_last) is shown again for 3 minutes. A kill before the camera returns the photo cannot be recovered. Practice: batch publishes while he is mid-run. Artifact 1797371984-2d9a.
- 2026-12-15: Poppea Mad Forest r31 died 30:05 to the Reaper (Laurel 7, no Metaglios, Tiragisu 1, no Clock Lancet). r31 now plans Crimson Shroud: Metaglio Left/Right boosted to the top, 2 passive slots held until 15:00 while both fit, 'Next' says where they lie. Unverified: whether owned Metaglios show up on level-ups for levelling to 9 (the wiki implies so via max level 9). Artifact 1797374006-031f.
- 2026-12-15: Audited the Poppea Mad Forest r31 run (40 picks replayed). One new miss: Heaven Sword Crit +2.5% lost to Might +0.5% on a Limit Break screen; Heaven Sword added to the crit weapons and the Might reason reworded. 131 checks; artifact 1797375189-91b3.
- 2026-12-15: Vini mis-taps cards sometimes and pressed "Took it" by mistake. Removed the "Took it" / "Took something else" buttons: the next screenshot decides what was taken (inferTaken); two tests pin that an accidental pick is followed from the screen. Layout: run form is Goal, Stage, Character, suggestions, Arcanas, then Start (decisions before the button); End run moved below the screenshot buttons as a small button and the page scrolls back up after Start; sections now Pick, Goals, Evolve, Builds, Stages, Rules, Tiers, Log. Artifact 1797375842-ce5b.
- 2026-12-15: Vini had to scroll past his screenshot to see the answer. The answer now sits right under the Screenshot/Photo buttons, the screenshot (smaller) and note box below it, and the page scrolls to the answer when reading starts. Artifact 1797376221-9fb0.
- 2026-12-15: Vini: the minute-31 goal never pointed him at Clock Lancet or the Metaglios (replay: the Next line only named evolution partners, then nothing after 10:00). r31 now has a Reaper kit (Laurel, Metaglio Left, Metaglio Right, Clock Lancet, Tiragisu): the Next line leads with the missing pieces that still fit (weapon slot free; both Metaglios only while two passive slots are free; Tiragisu with a slot left), and the run bar shows the kit with ✓/✗ from the run's picks and the latest screen. The r31 tip is rewritten as plain steps; Metaglios exist on every stage except Bat Country, Tiny Bridge and Eudaimonia Machine (wiki, edited 2026-10-19). Open: whether owned Metaglios show up on level-ups (wiki silent). Artifact 1797429297-7ae9.
- 2026-12-16: Vini cleared minute 31 (Crimson Shroud + Infinite Corridor) and set both evolutions as the r31 goal. Engine: ingredient cards (new rings, owned kit levels) beat the main weapon; ring slots held once Clock Lancet is owned, until 20:00; other evolution passives wait for kit slots. 6 new checks, 5 red before the fix.
- 2026-12-16: Red Death video digested. Core build read from screen: Santa Water, Runetracer, Clock Lancet, Song of Mana + Empty Tome, Spinach, Pummarola (unconfirmed icon), Spellbinder. "Frantic" = Hyper checkbox. Video is pre-1.0; wiki confirms kill-one-Reaper unlock, HP x level, red gem past 400 gems. Asked Vini whether he already owns Red Death and wants it as a guide goal.
- 2026-12-16: Vini: "let's keep our strategy" for Red Death. No Clerici level-2 video route; the unlock comes from killing a Reaper with the r31 kit (Crimson Shroud + Infinite Corridor) by staying past 30:00 until one dies. Pending: Vini checks whether Red Death already shows as buyable (his 2026-12-16 minute-31 clear may have killed one).
- 2026-12-16: Vini owns Red Death (bought). Added to OWNED_CHR and as the first gold-run suggestion (fastest character; wiki-gold-farming Eudaimonia clears); goal 'reddeath' ticked in prefs/goals. Artifact 1797434927-6114.
- 2026-12-16: Vini asked to double-stack Axe + Death Spiral on Red Death. Wiki Death_Spiral (Tips, read 2026-12-16): Red Death can take Axe beside his starting Death Spiral, but it never evolves into a second one. Engine: a new weapon whose evolution is already held gets -2 and no evolution or S-tier credit; a starting evolved weapon no longer hides a taken base Axe from the slot count. 2 checks, both red before the fix.
- 2026-12-16: Vini owns 7/22 Arcanas (Randomazzo screenshot): + 0 Game Killer, IV Awake, XV Disco of Gold. Awake goes after Sarabande, second on minute-31 runs (+3 Revivals); Disco of Gold first on gold runs; Game Killer (stops XP) recognised but never suggested. Effects from primagames.com/gaming/all-arcana-cards-in-vampire-survivors (read 2026-12-16). 8 new checks, all red before the fix.
- 2026-12-18: Vini owns 10/22 Arcanas (Randomazzo photo): + XVI Slash, VII Iron Blue Will. Both sit after Disco of Gold and move behind Wicked Season (and the goal's Arcana) when the starting weapon is on their list (ARC_MAIN): Slash for Red Death (Death Spiral) and Antonio (Whip); Iron Blue Will only for Knife/Axe starters. Wiki Slash_(XVI), Iron_Blue_Will_(VII), read 2026-12-18. 10 new checks, 4 red without the move-up.
- 2026-12-24: Vini: the in-page camera does not focus. The guide never asked for focus, and a multi-lens phone may hand over a fixed-focus lens (which one applied to his phone is unknown). Now: continuous focus on open, tap the picture to focus, other back lenses tried when the first cannot focus, and a hint when none can. New `quick-guide/test-camera.mjs` (12 fake-lens checks); also run in headless Chrome with a fake camera. Not yet confirmed on his phone. Artifact 1798111484-61bb.
- 2026-12-24: Vini: the guide kept asking for Clock Lancet he already had (Cavallo, Green Acres, r31). Cause: the reader named icons from memory and got them wrong (Clock Lancet read as Cross, Empty Tome as Crown, Tiragisu as Pummarola). Now a labelled icon sheet, built in the page from icons.css, goes with every photo. Check on the two real photos with Claude Sonnet via the CLI (not the page's own reader): 4 of 4 reads fully right with the sheet, 0 of 2 without. Each missing Reaper kit piece also has an "I have it" button (saved as `have` on the run, with Undo). Three engine tests added (181). The 11:43 UTC photos taken after the camera fix are sharp. Artifact 1798112789-608f.
- 2026-12-24: Reviewed the runs since 2026-12-18 (Cavallo Green Acres r31, died, no time noted, last picture ~11:54 UTC; Red Death Lake Foscari died; three quit early). Two fixes. (1) Banish: he ran out of skips and rerolls with all 10 banishes unused, then had to fill a slot meant for a Metaglio. When the answer is Skip or Reroll, the guide now first names up to 2 cards to banish (never goal pieces, evolution partners or Arcana items); since 1.16.100 the menu stays open after a banish (research/guides/post-1.11-changes.md; wiki Banish). (2) Icons: the first icon-sheet version still read Holy Wand as Magic Wand and Hellfire as Garlic, because the prompt said nothing evolves before 10:00. That line is gone; his 09:22 photo shows a Holy Wand, so early evolutions are trusted when the sheet was used. Check with the page's full prompt on 4 real photos through Claude Sonnet in the CLI: 7 of 8 inventory reads right; the miss was a photo with the top row cut off. Not yet confirmed with the page's own reader: each saved read now carries `sheet: true/false`, so the next review can tell. The earlier "4 of 4" check used a shortened prompt and hid problem (2): test reads with the page's real prompt. 197 engine checks. Camera focus: his photos from 11:43 UTC on are sharp. Artifact 1798115252-aab4.
- 2026-12-27: Vini sent his Collection (7 photos, 123/427). Added XII Out of Bounds (third for r31: the kit has Clock Lancet) and XIV Jail of Crystal (early only for Magic Wand / Runetracer starters) to every Arcana table; Gennaro, Lama and Pasqualina to OWNED_CHR (inferred from runs and level-50 Arcanas). The Arcana screen now uses the same per-character order as the run board (before, it ignored the character). New goals: "l50" (Antonio, Imelda, Giovanna) and "scrolls" (Sketamari); "inverse" and "sigma" now say what is still missing. Goal ticks "groove" and "clerici" were removed from prefs/goals: Mad Groove (VIII) and Divine Bloodline (IX) are not in the Collection photo, although his 2026-12-16 Mad Forest run is logged as cleared at 31. Ask him if he disagrees. 11 new checks, 7 red before. Artifact 1798371201-841e.
- 2026-12-27 (wrap-up): goal ticks `groove` and `clerici` are back in prefs/goals, set by Vini after two new cleared runs. Leave them. Owned tables not changed yet; done in the next entry.
- 2026-12-27 (Unlocks screen, 10 photos): Mad Groove and Divine Bloodline confirmed (14/22): neither is on the list with Hide Completed on. Ranked: r31 = 4th and 5th, gold = Mad Groove 2nd, low elsewhere. Pugnala added to OWNED_CHR (her 10-minute unlock is done), 4th for strong. New goals `pugnala`, `gallo`, `assunta`; `l50` now covers the seven other level-50 Arcanas; `sigma` rewritten. Corrected: Vento Sacro needs 15 minutes with Zi'Assunta, and Phieraggi needs Tiragisu. Unknown: which of Dommario, Porta, Arca, Poe, O'Sole, Gallo, Divano he has bought (so they are not in OWNED_CHR and not suggested; add Gallo and Divano to r31 once bought). The two 2026-12-27 runs have no `picks` rows: he has not said whether he used the camera. Artifact 1798397682-2536.
- 2026-12-27: Vini: "I tried camera once and have memory issues." Evidence: no picture was uploaded on 2026-12-27 (last asset 2026-12-24 11:54 UTC), and the page uploads right after shrinking, so it died at the camera or before the shrink, not while reading. Which camera (in-page or the phone's app) is UNKNOWN. Changes: the video is released on close; the camera stops when the page goes to the background; the in-page photo is captured at reading size once (no second decode); a mark in localStorage (`qg_cam`) survives only a killed page, so the next load says so, records the step in `prefs/cam` {at, stage, low} and uses a 1280x720 stream for 24 h. `prefs/cam` also records why the camera app was opened (chosen, or the in-page error name). NEXT TIME HE REPORTS IT: read `prefs/cam` first. Nine new camera tests. Not confirmed on his phone. Artifact 1798398366-3cea.
- 2026-12-27 (second wrap-up): new cleared run after the camera fix: Pugnala, Mad Forest, objective `lvl`, 58 min logged between start and end (a3f1e465, ended 21:59 UTC); Vini then ticked goal `pugnala`. Leave the tick. NEXT SESSION: confirm that her level-50 Arcana and Eight The Sparrow unlocked (Unlocks screen or his word), then add the Arcana to OWNED_ARC (would be 15/22) with the impact.mjs review. No `picks` rows for this run and `prefs/cam` does not exist, so there is no camera evidence yet, for or against the fix.
- 2027-01-01 (22 photos: character screen, full Unlocks list, Castlevania section partly): Gemini owned (15/22), 15 more characters in OWNED_CHR, Gallo and Divano 2nd and 3rd for r31, characters that still owe an Arcana first for lvl, Maruto in strong. New goals `buy`, `coop`, `ghost`, `coffins`, `maruto`, `leon`, `seals`, `lvl80`, `extra`; `assunta` is now only the union; `sigma` and `sammy` rewritten; goal tick `gallo` set by us (Bracelet and the Green Acres Skip are gone from his list). New recipes: SpellStrom, Vampire Killer, Glass Fandango. 11 new checks, 5 red on the old page. Left alone: run b1296cdd (Gallo, Green Acres) is still open in the log, result unknown, so "Play this" refuses until he ends it. Limits: Gemini, Vampire Killer, Alchemy Whip and Glass Fandango have no icon in icons.css (upstream data stops at 1.11). Artifact 1798847159-9812.
- 2027-01-01: Vini confirmed the six purchases (Dommario, Porta, Arca, Poe, O'Sole, Ambrojoe): added to OWNED_CHR, the four that owe an Arcana joined the lvl suggestions, tick `buy` set. Offered, not answered: goals for the Emerald Diorama and Ante Chamber coffins. Artifact 1798847387-f339.
