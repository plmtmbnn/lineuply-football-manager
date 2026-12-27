# AGENTS.md: LINEUPLY

Guidelines for AI coding agents working in this repository.

## Architecture & Boundaries

- **Pure FMM Engine (`src/engine/`)**: `fmm-roles.ts` (25 roles with `style` and `complementaryRoles`), `fmm-formations.ts` (13 formations, 11 slots each), `fmm-tactics.ts`, `positions.ts` (includes `oppositeFlank`), and `hungarian.ts` must remain pure, deterministic TypeScript with **zero** React, Zustand, or Dexie imports.
- **Tactical Styles, Key Players & Match Context**:
  - 6 `TacticalStyle` presets (`auto`, `high-press`, `possession`, `waiting-counter`, `full-defensive`, `direct-physical`).
  - Store **Position**, optional **Preferred Role**, and up to 3 **Traits** (no Name input, no pre-filled dummy players; editable via `updateKeyPlayer`). Formation fit returns `null` when empty, scores opposite flanks as adjacent (`78`), keeps user's pick at >= 70%, and otherwise surfaces a better-fitting alternative plus Top 3 formation matches.
  - Traits are scoped by positional group (`def`, `mid`, `att`). `useMatchContext` (default `false`: Match State, Opponent Scout, Weather) performs full adaptation in `auto` mode and stepped **Nudge & Warn** (`<= 1 step` scout/weather, `<= 2 steps` late `chasing`/`protecting`) on explicit styles.
  - User `slotRoleOverrides` apply before `balanceUnassignedRoles` (reset on formation change), and manual `instructionOverrides` apply last (reset on style change). `computeDutyBalance`, `computeSynergyPairs`, truthful `reasonKeys`, and 9 `warningKeys` run on the final resolved state.
- **Persistence (`src/db/` & `src/store/`)**: IndexedDB (`lineuply_fmm_db`) goes through `Dexie` (`src/db/database.ts`), validated at boundaries with `Zod` (`src/schemas/squad-schema.ts`), and exposed via `useAppStore` (`src/store/useAppStore.ts`, including `setTacticalStyle`, `setInstructionOverride`, `clearInstructionOverrides`, `renameSetup`, `duplicateSetup`). New setup fields (`tacticalStyle`, `instructionOverrides`) must keep optional safe defaults for v2 JSON/IndexedDB compatibility.
- **UI (`src/features/` & `src/components/`)**: Mobile-first dark tactical theme (`#0A0B08` base, `#141610` cards, `#B8FF00` electric lime accents, `color-scheme: dark` with custom dark `<select>` styling in `src/index.css`). Views: `AssistantView` (keyed by `activeSetupId` in `App.tsx`), `RoleGuideView`, `SummaryView`, `SettingsView`, `FmmPitch`. Keep `>= 44px` mobile tap targets, `min-w-0` on grid cards/items for `320px` safety, and labeled safe-area mobile bottom nav.
- **Bilingual (`src/i18n/translations.ts`)**: All UI strings, 6 tactical styles, 13 FMM instructions, 25 role guides, duty/synergy labels, scout/weather labels, reasoning keys, and warning keys must exist in both `en` and `id`.

## Conventions

- **Package Manager**: Always use `pnpm` (preserve `pnpm-lock.yaml`).
- **Line Endings**: `.gitattributes` enforces `eol=lf` to match `biome.json`.
- **Verification**: Run `pnpm lint` (Biome), `pnpm test` (Vitest), and `pnpm build` (`tsc && vite build`) before finishing changes.
- **Conventional Commits v1.0.0**: All commit messages are validated by `commitlint` via `.husky/commit-msg`.
- **CodeGraph**: Run `codegraph explore "<query>"` when `.codegraph/` is present before broad grepping.
