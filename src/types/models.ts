import type {
  GameType,
  InstructionOverrides,
  KeyPlayer,
  MatchState,
  OpponentScout,
  TacticalStyle,
  WeatherCondition,
} from "../engine/fmm-tactics";

export type AppLanguage = "en" | "id";

export interface TacticalSetup {
  id: string;
  name: string;
  isDemo?: boolean;
  gameType: GameType;
  selectedFormationId: string;
  tacticalStyle: TacticalStyle;
  keyPlayers: KeyPlayer[];
  useMatchContext: boolean;
  matchState: MatchState;
  slotRoleOverrides: Record<string, string>;
  instructionOverrides: InstructionOverrides;
  scout: OpponentScout;
  weather: WeatherCondition;
  createdAt: number;
  updatedAt: number;
}

export interface SetupExportBundle {
  version: 2;
  exportedAt: string;
  setup: Omit<TacticalSetup, "id" | "createdAt" | "updatedAt">;
}
