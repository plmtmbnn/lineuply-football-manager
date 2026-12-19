# LINEUPLY — In-Game Tactical Assistant (FMM 2027)

> **Your Football Manager Mobile 2027 Tactical Assistant** (100% browser-based, offline-first).

## Features (v0.1.0)

- **Game Edition Support**: Built for **Football Manager Mobile 2027** (with **Football Manager 2027** marked *Coming Soon*).
- **13 Popular FMM Formations**:
  - `4-3-3 DM Wide`, `4-3-3 Attack`, `4-2-3-1 Wide`, `4-2-3-1 MC Wide`, `4-4-2`, `4-4-2 Diamond Narrow`, `4-1-4-1 DM Wide`, `4-3-1-2`, `4-2-4 Wide`, `3-4-3`, `3-5-2`, `5-3-2 WB`, `5-2-3 WB`.
- **Key Player Synergy (`src/engine/fmm-tactics.ts`)**:
  - Starts clean (no dummy players) — add or edit **3–4+ best key players** by **Position**, optional **Preferred Role**, and up to **3 standout traits**.
  - Shows Top 3 matching formations when key players exist (empty state shows prompt instead of 100%), keeps your chosen formation when fit ≥ 70%, or suggests a better-fitting formation.
  - Balances all 11 pitch roles around your key players and match instructions (e.g. pairing an *Advanced Playmaker* with a *Ball-Winning Midfielder*/*Anchor*, *Inside Forward* with overlapping *Wing-Back*, high offside line upgrading *GK* to *Sweeper Keeper*).
  - Includes one-tap **Use fallback role** overrides per pitch slot and live **Tactical Warnings** for role clashes.
- **Full 13 FMM Team Instructions + Optional Match-Day Context**:
  - Outputs **Team Mentality, Width, Passing Tempo, Creative Freedom, Defensive Line, Closing Down, Tackling, Offside Trap, Time Wasting, Final Third, Passing Style, Passing Focus, and Goalkeeper Distribution**.
  - **Team Mentality** and **Time Wasting** adapt dynamically from formation style, Key Player trait balance, and optional match context.
  - **Match-Day Scout & Weather** is optional (toggle **Apply to Recommendation** ON when needed) for **Match State** (*Level, Chasing Goal, Protecting Lead*), **Opponent Tactic** (*Deep Line, High Press, Counter-Attack, Wing Play, Central Possession, Long Ball*), **Opponent Strength**, and **Weather** (*Dry, Wet, Windy, Muddy*).
- **FMM Role Guide & Strategy Summary**:
  - Built-in guide explaining **when to use** and **when to avoid** all 25 FMM roles (*Full-Back vs Wing-Back, Advanced Playmaker, etc.*).
  - One-tap **Copy Match Plan** strategy summary sheet.
- **Bilingual (EN & ID) + Offline PWA**:
  - English & Bahasa Indonesia switchable anytime, Dexie IndexedDB persistence, Zod v2 JSON import/export, and `vite-plugin-pwa`.

## Commands

```bash
pnpm dev      # Start local dev server
pnpm test     # Run Vitest unit tests
pnpm lint     # Run Biome check
pnpm format   # Format & fix with Biome
pnpm build    # Type-check (tsc) and build production PWA bundle
pnpm release  # Generate release & CHANGELOG.md via changelogen (no auto-commit)
```
