import { create } from "zustand";
import { db, getSavedLanguage, getSetting, setSetting } from "../db/database";
import type {
  GameType,
  KeyPlayer,
  MatchState,
  OpponentScout,
  WeatherCondition,
} from "../engine/fmm-tactics";
import {
  type KeyPlayerInput,
  keyPlayerInputSchema,
  setupExportBundleSchema,
} from "../schemas/squad-schema";
import type {
  AppLanguage,
  SetupExportBundle,
  TacticalSetup,
} from "../types/models";

export type ActiveTab = "assistant" | "roles" | "summary" | "settings";

export const DEMO_SETUP_ID = "demo-fmm27-setup";

function makeId(prefix: string): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function createDemoSetup(): TacticalSetup {
  const now = Date.now();
  return {
    id: DEMO_SETUP_ID,
    name: "FMM 2027 — Main Tactic",
    isDemo: true,
    gameType: "fmm-2027",
    selectedFormationId: "4-3-3-dm-wide",
    keyPlayers: [],
    useMatchContext: false,
    matchState: "level",
    slotRoleOverrides: {},
    scout: {
      style: "balanced",
      strength: "equal",
    },
    weather: "dry",
    createdAt: now,
    updatedAt: now,
  };
}

interface AppState {
  isLoading: boolean;
  error: string | null;
  activeTab: ActiveTab;
  language: AppLanguage;
  setups: TacticalSetup[];
  activeSetupId: string | null;

  initApp: () => Promise<void>;
  setActiveTab: (tab: ActiveTab) => void;
  setLanguage: (lang: AppLanguage) => Promise<void>;
  selectSetup: (setupId: string) => Promise<void>;
  createSetup: (name: string) => Promise<void>;
  deleteSetup: (setupId: string) => Promise<void>;
  setGameType: (gameType: GameType) => Promise<void>;
  setFormation: (formationId: string) => Promise<void>;
  addKeyPlayer: (input: KeyPlayerInput) => Promise<void>;
  updateKeyPlayer: (playerId: string, input: KeyPlayerInput) => Promise<void>;
  removeKeyPlayer: (playerId: string) => Promise<void>;
  setScout: (scout: OpponentScout) => Promise<void>;
  setWeather: (weather: WeatherCondition) => Promise<void>;
  setUseMatchContext: (enabled: boolean) => Promise<void>;
  setMatchState: (matchState: MatchState) => Promise<void>;
  setSlotRoleOverride: (slotId: string, roleId: string | null) => Promise<void>;
  exportActiveSetupJson: () => string | null;
  importSetupJson: (rawJson: string) => Promise<boolean>;
  restoreDemoSetup: () => Promise<void>;
  resetAllData: () => Promise<void>;
  clearError: () => void;
}

async function seedDemoIfEmpty(): Promise<string> {
  const existing = await db.setups.toArray();
  if (existing.length > 0) {
    const saved = await getSetting("activeSetupId");
    const found = existing.find((s) => s.id === saved);
    return found ? found.id : existing[0].id;
  }
  const demo = createDemoSetup();
  await db.setups.put(demo);
  await setSetting("activeSetupId", demo.id);
  return demo.id;
}

async function patchActiveSetup(
  get: () => AppState,
  set: (partial: Partial<AppState>) => void,
  updater: (current: TacticalSetup) => TacticalSetup,
): Promise<void> {
  const { activeSetupId, setups } = get();
  if (!activeSetupId) return;
  const current = setups.find((s) => s.id === activeSetupId);
  if (!current) return;
  const updated = { ...updater(current), updatedAt: Date.now() };
  await db.setups.put(updated);
  set({
    setups: setups.map((s) => (s.id === activeSetupId ? updated : s)),
  });
}

export const useAppStore = create<AppState>((set, get) => ({
  isLoading: true,
  error: null,
  activeTab: "assistant",
  language: "en",
  setups: [],
  activeSetupId: null,

  initApp: async () => {
    set({ isLoading: true, error: null });
    try {
      const [language, activeSetupId] = await Promise.all([
        getSavedLanguage(),
        seedDemoIfEmpty(),
      ]);
      const setups = await db.setups.orderBy("updatedAt").reverse().toArray();
      set({ isLoading: false, language, setups, activeSetupId });
    } catch (err) {
      set({
        isLoading: false,
        error:
          err instanceof Error ? err.message : "Failed to load local setups",
      });
    }
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  setLanguage: async (lang) => {
    await setSetting("language", lang);
    set({ language: lang });
  },

  selectSetup: async (setupId) => {
    await setSetting("activeSetupId", setupId);
    set({ activeSetupId: setupId });
  },

  createSetup: async (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const now = Date.now();
    const created: TacticalSetup = {
      id: makeId("setup"),
      name: trimmed,
      isDemo: false,
      gameType: "fmm-2027",
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: [],
      useMatchContext: false,
      matchState: "level",
      slotRoleOverrides: {},
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      createdAt: now,
      updatedAt: now,
    };
    await db.setups.put(created);
    await setSetting("activeSetupId", created.id);
    const setups = await db.setups.orderBy("updatedAt").reverse().toArray();
    set({ setups, activeSetupId: created.id });
  },

  deleteSetup: async (setupId) => {
    await db.setups.delete(setupId);
    const setups = await db.setups.orderBy("updatedAt").reverse().toArray();
    const nextId = setups[0]?.id ?? null;
    if (nextId) {
      await setSetting("activeSetupId", nextId);
    } else {
      await db.settings.delete("activeSetupId");
    }
    set({ setups, activeSetupId: nextId });
  },

  setGameType: async (gameType) => {
    await patchActiveSetup(get, set, (s) => ({ ...s, gameType }));
  },

  setFormation: async (selectedFormationId) => {
    await patchActiveSetup(get, set, (s) => ({
      ...s,
      selectedFormationId,
      slotRoleOverrides: {},
    }));
  },

  addKeyPlayer: async (input) => {
    const parsed = keyPlayerInputSchema.parse(input);
    await patchActiveSetup(get, set, (s) => {
      if (s.keyPlayers.length >= 11) return s;
      const next: KeyPlayer = { ...parsed, id: makeId("kp") };
      return { ...s, keyPlayers: [...s.keyPlayers, next] };
    });
  },

  updateKeyPlayer: async (playerId, input) => {
    const parsed = keyPlayerInputSchema.parse(input);
    await patchActiveSetup(get, set, (s) => ({
      ...s,
      keyPlayers: s.keyPlayers.map((kp) =>
        kp.id === playerId ? { ...kp, ...parsed } : kp,
      ),
    }));
  },

  removeKeyPlayer: async (playerId) => {
    await patchActiveSetup(get, set, (s) => ({
      ...s,
      keyPlayers: s.keyPlayers.filter((kp) => kp.id !== playerId),
    }));
  },

  setScout: async (scout) => {
    await patchActiveSetup(get, set, (s) => ({ ...s, scout }));
  },

  setWeather: async (weather) => {
    await patchActiveSetup(get, set, (s) => ({ ...s, weather }));
  },

  setUseMatchContext: async (useMatchContext) => {
    await patchActiveSetup(get, set, (s) => ({ ...s, useMatchContext }));
  },

  setMatchState: async (matchState) => {
    await patchActiveSetup(get, set, (s) => ({ ...s, matchState }));
  },

  setSlotRoleOverride: async (slotId, roleId) => {
    await patchActiveSetup(get, set, (s) => {
      const next = { ...(s.slotRoleOverrides ?? {}) };
      if (roleId) {
        next[slotId] = roleId;
      } else {
        delete next[slotId];
      }
      return { ...s, slotRoleOverrides: next };
    });
  },

  exportActiveSetupJson: () => {
    const { setups, activeSetupId } = get();
    const active = setups.find((s) => s.id === activeSetupId);
    if (!active) return null;

    const bundle: SetupExportBundle = {
      version: 2,
      exportedAt: new Date().toISOString(),
      setup: {
        name: active.name,
        isDemo: false,
        gameType: active.gameType,
        selectedFormationId: active.selectedFormationId,
        keyPlayers: active.keyPlayers,
        useMatchContext: Boolean(active.useMatchContext),
        matchState: active.matchState ?? "level",
        slotRoleOverrides: active.slotRoleOverrides ?? {},
        scout: active.scout,
        weather: active.weather,
      },
    };
    return JSON.stringify(bundle, null, 2);
  },

  importSetupJson: async (rawJson) => {
    try {
      const raw = JSON.parse(rawJson) as unknown;
      const parsed = setupExportBundleSchema.parse(raw);
      const now = Date.now();
      const id = makeId("setup");
      const imported: TacticalSetup = {
        ...parsed.setup,
        id,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      };
      await db.setups.put(imported);
      await setSetting("activeSetupId", id);
      const setups = await db.setups.orderBy("updatedAt").reverse().toArray();
      set({ setups, activeSetupId: id, error: null });
      return true;
    } catch {
      return false;
    }
  },

  restoreDemoSetup: async () => {
    const demo = createDemoSetup();
    await db.setups.put(demo);
    await setSetting("activeSetupId", demo.id);
    const setups = await db.setups.orderBy("updatedAt").reverse().toArray();
    set({ setups, activeSetupId: demo.id });
  },

  resetAllData: async () => {
    await db.setups.clear();
    await db.settings.delete("activeSetupId");
    set({ setups: [], activeSetupId: null });
  },

  clearError: () => set({ error: null }),
}));
