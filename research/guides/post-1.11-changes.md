# Vampire Survivors: what changed after patch 1.11, and the current meta

- **Sources** (all read 2026-12-14; details per section):
  - Steam news feed, official poncle posts, via `api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1794680` (same content as store.steampowered.com/news/app/1794680; the HTML page itself rendered empty to our fetcher).
  - Official wiki version history: https://vampire.survivors.wiki/w/Version_history (first ~100k of 210k chars read; community-edited, counts have small inconsistencies).
  - Apple App Store lookup API (ids 6444525702, 6478975337) and Google Play listing for `com.poncle.vampiresurvivors`.
  - Tier lists: rogueranker.com, choostgames.com (see Current meta).
- **Author**: poncle (Luca Galante signs the Steam posts); wiki contributors; tier list sites as named.
- **Published/Updated**: per entry below. Newest dated source is 2026-12-09 (App Store listing).
- **Game version**: this note covers 1.12 through 1.16.111 stable, plus the 1.17 public-beta.
- **Read on**: 2026-12-14.

## Current version

- **PC (Steam) stable: 1.16.111, 2026-10-16** (Steam post "1.16.111: hotfixes - Next patch preview"). It was the newest post in the Steam feed on 2026-12-14. Public-beta branch had 1.17.108 (same post).
- **Mobile: iOS "Vampire Survivors" 1.16.111, updated 2026-10-26** (App Store lookup API `currentVersionReleaseDate`). **Android: 1.16.111, "Updated on Oct 21, 2026"** (Google Play listing HTML). Both match PC stable.
- **1.17 is not confirmed on stable.** The Apple Arcade app "Vampire Survivors+" shows 1.17.121 dated 2026-12-09 (App Store lookup API), but no Steam post or wiki entry announces 1.17 stable (wiki Version history has no 1.17 entry). Inference: 1.17 is rolling out or in beta; a Steam post after 2026-10-16 may exist that the API did not return. (unverified)

## Timeline after 1.11

1.11 itself: "Patch 1.11: The Darkasso", Steam post 2024-08-16 (already in `data.js`). Dates below are Steam post dates unless noted.

### 1.12 "The Castellated One" + Ode to Castlevania (paid DLC), 2024-10-31
- Source: https://store.steampowered.com/news/app/1794680 post "Ode to Castlevania is out now!" (gid 6146943657173896938); wiki Version history.
- DLC: 20+ characters, 40+ weapons/evolutions, 30+ music tracks, one huge stage (Konami collab). Patch added QoL (advanced music selection, MEGA SEAL, pause-map zoom, pause-menu arcana info) per the wiki.
- Mobile: DLC reported on iOS/Android at launch by outside press (see Mobile parity).

### 1.13 "The Coop" + Emerald Diorama (free DLC), 2025-04-10
- Source: Steam post "Emerald Diorama is free and out now" (gid 1796631172250626); wiki.
- Emerald Diorama (SaGa collab, free): 12+ characters, 16+ weapons, 9 music tracks, a new stage, party-style characters. Unlock: Emerald Disk, 50k gold at the Moongolow merchant.
- Base game: stage The Coop, character Gazebo, weapon Gaze of Gaea (evo Embrace of Gaea; wiki says Gazebo evo with Parm Aegis), passive Parm Aegis, power-up Seal All, 1 Darkana (Darkana III per post), speed-up relic, 2 adventures ("To End an Ice Age", "Tides of the Foscari").
- Cross-save arrived on PC, Xbox, Android, iOS (Switch later, PlayStation unlikely).
- Hotfix 1.13.112, 2025-05-28 (Steam post, bug fixes only).

### 1.14 + Ante Chamber (free DLC) + Online Co-op + Ode to Castlevania expansion, 2025-10-28
- Source: Steam posts "Ante Chamber out now, for free!" (gid 1814309641613560), "Coming Soon: New content for Ode to Castlevania" (2025-10-22), hotfix 1.14.105 (2025-10-31); wiki.
- Ante Chamber (Balatro collab, free): 4 characters, 4 weapons plus evolutions, 1 stage, Survarots mechanic (new stat/ability cards, also in base game). Unlock: Joker Disk, 50k gold.
- Base game: stages Westwoods and Mazerella, Party Mode relic (up to 4 characters), 2 characters (Chula-Reh, Zi'Appunta Belpaese), 2 weapons (Magi-Stone, Ammo Appalate) with 3 evolutions, power-up Preserve, passive Karoma's Mana, 3 Darkanas.
- Ode to Castlevania update (paid DLC owners, no price change): 16 new secret characters, 3 weapons + evos, 13 new "unions" linking DLC weapons to base-game evos, 1 adventure, 12 music tracks.
- Online co-op (free roaming, DLC only if all players own it). Open beta began 2025-08-29.
- Release calendar per the post: "Mobile: new content available today, online arriving in November."

### 1.15 "The Wet One", 2026-06-06
- Source: Steam posts "Legacy of the Bloodmoon is coming this summer!" and "Update 1.15 - list of fixes" (both 2026-06-06); wiki.
- Multiple save slots, Character Setup panel (skins, eggs), content filters, big stability and load-time work.
- Content: stage The Lycaeum, 2 characters (Para Kooleo, Big Troubler per wiki), 3 Darkanas (Stake to Your Heart, Edge of the Earth, Heir of Fate per wiki), 3 relics, 1 music track. Weapons: Steam post says "either 2 or 10", wiki header says 7 but lists 8 names. Treat as about 8, 2 of them evolutions (Miracle of Multiplication, Spirit Disturbance).
- Balance: buffed Magi-Stone and Mille Bolle Blu; Astarte follower cap fixed to 10; Lightning Ring original behavior restored.
- Other platforms later in June (Steam post); Switch 2 version announced.

### 1.16 + Legacy of the Bloodmoon (paid DLC, about 0.99 USD) + Moonspell content buff, 2026-08-28
- Source: Steam post "Legacy of the Bloodmoon is out now!" (gid 1842212951303118); wiki.
- Bloodmoon: 12 characters, 16+ weapons and evolutions (including a FireBall), 11 music tracks, 1 adventure, 1 very large stage. Pilgrimage of Saint Baal'Thasar; "red moon" theme.
- Legacy of the Moonspell got 4 characters, 5 weapons, 1 track, plus buffs to the original cast, at a reduced price.
- 1.16.100 changes: Banish keeps the level-up menu open, Quickstart picks setups tied to missing unlocks, Operation Guns / Emergency Meeting special passives now appear as level-up options even past the passive cap.
- Hotfix 1.16.107, 2026-08-30 (weapon glitches, texture bug, Prestige skin stats). Hotfix 1.16.111, 2026-10-16 (see Current version; includes "Reduced knockback received by Bloodmoon bosses", Vicious Hunger gold yield buff, Argent Flow and LunarBight fixes).
- Per the post, Android and Switch got 1.16.105 about a week later.

### 1.17 public-beta (1.17.108), announced 2026-10-16, not confirmed stable
- Source: Steam post "1.16.111: hotfixes - Next patch preview".
- Listed as new: custom characters (Workshop support starting), 1 new stage, 1 relic, 1 character, 1 weapon and evolution, 1 Darkana, "1 new passive weapon, or maybe 4", Community Challenge winner Baron Husker. "Coming soon": 1 character, 2 weapons and evos, 2 Darkanas, 1 relic, Sefi Rotto. The 2026-08-28 post jokes the stage is a theme park.

### Not game patches but related
- Vampire Crawlers (separate game) released 2026-04-21; Jujutsu Kaisen Rumble: Survivaton and Warhammer Survivors are separate games on the VS engine.
- 48 Ode to Castlevania tracks added to the Steam soundtrack, 2026-10-16.

## Current meta

Weak area: nobody I could read dates a tier list after Bloodmoon. Treat all picks below as "good through 1.13/1.14" and unverified for Bloodmoon.

- rogueranker.com character tier list: labelled "March 2026", version v1.13, no publish date on the page. SS: Chaos (starts with all 21 Arcanas and Infinite Corridor, needs nearly all Ode to Castlevania secrets), Queen Sigma (picks an Arcana at intervals; needs full base game). S: Red Death, Big Trouser, Megalo Menya Moonspell, Je-Ne-Viv, Sammy, Babi-Onna, Scientist Mina.
- choostgames.com tier list: published 2026-04-19, version not stated. S characters: Queen Sigma, Red Death, Gallo Valletto, Cosmo Pavone. S weapons/evolutions: Bloody Tear (Whip + Hollow Heart), Heaven Sword (Cross + Clover), Infinite Corridor (Clock Lancet + Silver Ring), Death Spiral (Axe + Candelabrador), Holy Wand (Magic Wand + Empty Tome), Hellfire (Fire Wand + Spinach), Thousand Edge (Knife + Bracer), King Bible (Bible + Spellbinder), Phieraggi (Phiera + Eight The Sparrow). No arcana section.
- Agreement: Queen Sigma and Red Death in the top tier in both. Disagreement: Chaos is SS only in rogueranker (it is DLC-gated), and the other lists differ on A tier. Newer (April) vs older (March) differ little; choostgames lists no version, so rogueranker is the more checkable one.
- Arcanas: no source read ranks them. Gap to fill in a follow-up.
- Mobile caveat: Chaos and Queen Sigma need heavy unlocks (Ode to Castlevania DLC for Chaos), so for a phone player starting fresh the practical picks are the base-game ones (Queen Sigma path, Red Death, Krochi + Heaven Sword, Pugnala + Phieraggi).

## Mobile parity

- **Version: same as PC.** iOS 1.16.111 (2026-10-26), Android 1.16.111 (2026-10-21), PC stable 1.16.111 (2026-10-16). Sources: App Store lookup API, Google Play HTML, Steam post.
- **Lag**: mobile and consoles usually get a patch days to weeks later (1.15: "by the end of the month"; 1.16.105 "by the end of next week" for Android and Switch). Online co-op reached mobile in November 2025, a few weeks after PC (Steam post 2025-10-28).
- **DLC**: Ode to Castlevania confirmed on iOS/Android at its 2024-10-31 launch by outside press (pocketgamer.com, gematsu.com, a Game*Spark article; search snippets, not opened). Whether Emerald Diorama, Ante Chamber and Legacy of the Bloodmoon are purchasable on mobile is not confirmed: the Google Play page I read mentions no DLC and shows "In-app purchases" generically; the 2026-08-28 Steam post only says all platforms get stable 1.16.100 or higher. (unverified, check in the app Store tab / Moongolow)
- **Apple Arcade variant**: "Vampire Survivors+" is a separate iOS app at 1.17.121 (2026-12-09). If Vini's phone is iOS, check which app he has; they are on different versions.
- **Mobile-specific**: touchscreen controls, 1-4 player couch co-op in landscape (App Store description), cross-save with PC/Xbox since 2025-04-10. Wiki and tier lists mostly assume PC; flagged as such. Ads and in-app purchases present (Play listing).

## Impact on the planner

`data.js` stops at 1.11 (aggregate roughly, from sources above; many counts are "+" lower bounds):

- Characters: about 70 new (Ode 20, Ode update 16, Emerald 12+, Ante 4, Moonspell +4, Bloodmoon 12, base: Gazebo, Chula-Reh, Zi'Appunta, Para Kooleo, Big Troubler).
- Weapons plus evolutions/unions: about 120 or more (Ode 40+ and 16 more unions/evos, Emerald 16+, Bloodmoon 16+, Moonspell +5, Ante 8, base about 15).
- Arcanas (Darkanas): 7 confirmed since 1.11 (1 in 1.13, 3 in 1.14, 3 in 1.15), plus 1 to 3 in 1.17 beta. Ode, Emerald and Bloodmoon arcana counts not found.
- Stages: about 8 (Ode, Emerald Diorama, Coop, Westwoods, Mazerella, Ante Chamber, Lycaeum, Bloodmoon). Passives: Parm Aegis, Karoma's Mana, new power-ups Seal All and Preserve. New system: Survarots (a new category).
- Planner is PC-file-driven (`scripts/build-data.js` parses PC game files, not in repo), so a refresh needs the PC install or a manual scrape of the wiki.
