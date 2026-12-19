# AGENTS.md — LINEUPLY

Guidelines for AI coding agents working in this repository.

## Architecture & Boundaries

- **Pure FMM Engine (`src/engine/`)**: `fmm-roles.ts` (25 roles), `fmm-formations.ts` (13 formations, 11 slots each), `fmm-tactics.ts`, `positions.ts`, and `hungarian.ts` must remain pure, deterministic TypeScript with **zero** React, Zustand, or Dexie imports.
- **Key Players & Match Context**: Store **Position**, optional **Preferred Role**, and up to 3 **Traits** (no Name input, no pre-filled dummy players; editable via `updateKeyPlayer`). Formation fit returns `null` when empty, keeps user's pick at ≥ 70%, otherwise surfaces a better-fitting alternative plus Top 3 formation matches. Team Mentality adapts from formation `styleTag`, Key Player trait balance, and optional Match-Day context (`useMatchContext`, default `false`: Match State, Opponent Scout, Weather). Per-slot role overrides (`slotRoleOverrides`) reset on formation change, and tactical clashes emit `warningKeys`.
- **Persistence (`src/db/` & `src/store/`)**: IndexedDB (`lineuply_fmm_db`) goes through `Dexie` (`src/db/database.ts`), validated at boundaries with `Zod` (`src/schemas/squad-schema.ts`), and exposed via `useAppStore` (`src/store/useAppStore.ts`).
- **UI (`src/features/` & `src/components/`)**: Mobile-first dark tactical theme (`#0A0B08` base, `#141610` cards, `#B8FF00` electric lime accents). Views: `AssistantView`, `RoleGuideView`, `SummaryView`, `SettingsView`, `FmmPitch`.
- **Bilingual (`src/i18n/translations.ts`)**: All UI strings, 13 FMM instructions, 25 role guides, scout/weather labels, and reasoning keys must exist in both `en` and `id`.

## Conventions

- **Package Manager**: Always use `pnpm` (preserve `pnpm-lock.yaml`).
- **Verification**: Run `pnpm lint` (Biome), `pnpm test` (Vitest), and `pnpm build` (`tsc && vite build`) before finishing changes.
- **Conventional Commits v1.0.0**: All commit messages are validated by `commitlint` via `.husky/commit-msg`.
- **CodeGraph**: Run `codegraph explore "<query>"` when `.codegraph/` is present before broad grepping.
