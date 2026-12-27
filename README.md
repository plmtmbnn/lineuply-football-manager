# LINEUPLY: In-Game Tactical Assistant (FMM 2027)

> Your Football Manager Mobile 2027 tactical assistant (100% browser-based, offline-first).

## Features

- **Preferred Football Style (`src/engine/fmm-tactics.ts`)**: Choose your identity before reacting to opponents: **Auto (Balanced)**, **Aggressive Press**, **Control Possession**, **Waiting Counter**, **Full Defensive**, or **Direct Route-One**. Each preset previews its tactical DNA (`line · pressing · tempo/passing`).
- **13 Popular FMM Formations**: `4-3-3 DM Wide`, `4-3-3 Attack`, `4-2-3-1 Wide`, `4-2-3-1 MC Wide`, `4-4-2`, `4-4-2 Diamond Narrow`, `4-1-4-1 DM Wide`, `4-3-1-2`, `4-2-4 Wide`, `3-4-3`, `3-5-2`, `5-3-2 WB`, and `5-2-3 WB`.
- **Key Player Synergy & Full Role Control**:
  - Starts clean with no dummy players. Add or edit key players (3-4+ recommended) by **Position**, optional **Preferred Role**, and up to **3 standout traits** scoped to their line (`def`, `mid`, `att`).
  - Opposite-flank players (`DL`/`DR`, `WBL`/`WBR`, `ML`/`MR`, `AML`/`AMR`) score as adaptable swaps (`78`). Keeps your formation pick at fit >= 70%, or suggests a better match plus the Top 3 formations.
  - Interactive **Pitch Roles** view with **XI Balance** (`Def`/`Sup`/`Att`/`PM`), dashed SVG synergy links between complementary roles, and a full compatible-role dropdown per slot tagging `Recommended`, `Safe fallback`, and `Synergy`.
  - Unassigned slots rebalance around final roles (including manual overrides) and upgrade `GK` to `Sweeper Keeper` behind a `High` defensive line.
- **Interactive 13 FMM Team Instructions + Stepped Nudge & Warn**:
  - Tap any of the 13 instructions (**Team Mentality, Width, Passing Tempo, Creative Freedom, Defensive Line, Closing Down, Tackling, Offside Trap, Time Wasting, Final Third, Passing Style, Passing Focus, Goalkeeper Distribution**) to override it and check live clash warnings (9 checks covering role clashes, high-line counter risk, low-block press drain, missing midfield shield, short passing on wet/muddy pitches, and overcrowded playmakers).
  - Optional **Match-Day Scout & Weather** (**Apply Nudge**) nudges explicit styles by `<= 1 step` for opponent tactic/strength and weather (`<= 2 steps` for late `Chasing Goal` or `Protecting Lead`) instead of overwriting team identity.
- **Quick Setup Variants, Role Guide & Strategy Summary**:
  - Switch or clone setups from the header; rename, duplicate, delete, or import/export Zod-validated v2 JSON in **Settings**.
  - Searchable 25-role guide showing duty tags (`Def`/`Sup`/`Att`/`PM`), **when to use**, **avoid when**, and clickable partner role chips.
  - **Summary** view shows style, custom overrides, active warnings, and one-tap **Copy Match Plan** with clipboard error feedback.
- **Bilingual (EN & ID) + Offline PWA**: Full English and Bahasa Indonesia translations, Dexie IndexedDB persistence, dark-mode native `<select>` styling, mobile bottom nav with safe-area padding, and `vite-plugin-pwa`.

## Commands

```bash
pnpm dev      # Start local dev server
pnpm test     # Run Vitest unit tests (24 engine tests)
pnpm lint     # Run Biome check
pnpm format   # Format & fix with Biome
pnpm build    # Type-check (tsc) and build production PWA bundle
pnpm release  # Generate release & CHANGELOG.md via changelogen (no auto-commit)
```
