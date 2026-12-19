import Dexie, { type Table } from "dexie";
import type { AppLanguage, TacticalSetup } from "../types/models";

export interface AppSettingRecord {
  key: string;
  value: string;
}

class LineuplyDatabase extends Dexie {
  setups!: Table<TacticalSetup, string>;
  settings!: Table<AppSettingRecord, string>;

  constructor() {
    super("lineuply_fmm_db");
    this.version(1).stores({
      setups: "id, name, updatedAt",
      settings: "key",
    });
  }
}

export const db = new LineuplyDatabase();

export async function getSetting(key: string): Promise<string | undefined> {
  const row = await db.settings.get(key);
  return row?.value;
}

export async function setSetting(key: string, value: string): Promise<void> {
  await db.settings.put({ key, value });
}

export async function getSavedLanguage(): Promise<AppLanguage> {
  const val = await getSetting("language");
  return val === "id" ? "id" : "en";
}
