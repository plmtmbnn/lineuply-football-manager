import { z } from "zod";
import {
  CLOSING_DOWN_OPTIONS,
  CREATIVE_FREEDOM_OPTIONS,
  DEFENSIVE_LINE_OPTIONS,
  FINAL_THIRD_OPTIONS,
  GK_DISTRIBUTION_OPTIONS,
  MENTALITY_OPTIONS,
  PASSING_FOCUS_OPTIONS,
  PASSING_STYLE_OPTIONS,
  TACKLING_OPTIONS,
  TACTICAL_STYLES,
  TEMPO_OPTIONS,
  WIDTH_OPTIONS,
  YES_NO_OPTIONS,
} from "../engine/fmm-tactics";
import { POSITION_CODES } from "../engine/positions";

const positionSchema = z.enum(POSITION_CODES);

const traitSchema = z.enum([
  "fast",
  "creative",
  "aerial",
  "ball-winner",
  "clinical",
  "workhorse",
  "solid-defender",
]);

const instructionOverridesSchema = z
  .object({
    mentality: z.enum(MENTALITY_OPTIONS).optional(),
    width: z.enum(WIDTH_OPTIONS).optional(),
    tempo: z.enum(TEMPO_OPTIONS).optional(),
    creativeFreedom: z.enum(CREATIVE_FREEDOM_OPTIONS).optional(),
    defensiveLine: z.enum(DEFENSIVE_LINE_OPTIONS).optional(),
    closingDown: z.enum(CLOSING_DOWN_OPTIONS).optional(),
    tackling: z.enum(TACKLING_OPTIONS).optional(),
    offsideTrap: z.enum(YES_NO_OPTIONS).optional(),
    timeWasting: z.enum(YES_NO_OPTIONS).optional(),
    finalThird: z.array(z.enum(FINAL_THIRD_OPTIONS)).max(3).optional(),
    passingStyle: z.enum(PASSING_STYLE_OPTIONS).optional(),
    passingFocus: z.enum(PASSING_FOCUS_OPTIONS).optional(),
    gkDistribution: z.enum(GK_DISTRIBUTION_OPTIONS).optional(),
  })
  .default({});

export const keyPlayerInputSchema = z.object({
  name: z.string().trim().max(60).default(""),
  position: positionSchema,
  preferredRole: z.string().trim().max(60).optional(),
  traits: z.array(traitSchema).max(3).default([]),
});

export const tacticalSetupInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  isDemo: z.boolean().optional(),
  gameType: z.enum(["fmm-2027", "fm-2027"]).default("fmm-2027"),
  selectedFormationId: z.string().min(1),
  tacticalStyle: z.enum(TACTICAL_STYLES).default("auto"),
  keyPlayers: z
    .array(
      keyPlayerInputSchema.extend({
        id: z.string().min(1),
      }),
    )
    .max(11)
    .default([]),
  useMatchContext: z.boolean().default(false),
  matchState: z.enum(["level", "chasing", "protecting"]).default("level"),
  slotRoleOverrides: z.record(z.string(), z.string()).default({}),
  instructionOverrides: instructionOverridesSchema,
  scout: z.object({
    style: z.enum([
      "balanced",
      "deep-line",
      "high-press",
      "counter-attack",
      "wing-play",
      "central-possession",
      "long-ball",
    ]),
    strength: z.enum(["weaker", "equal", "stronger"]),
  }),
  weather: z.enum(["dry", "wet", "windy", "muddy"]),
});

export const setupExportBundleSchema = z.object({
  version: z.literal(2),
  exportedAt: z.string(),
  setup: tacticalSetupInputSchema,
});

export type KeyPlayerInput = z.infer<typeof keyPlayerInputSchema>;
export type ValidatedSetupExportBundle = z.infer<
  typeof setupExportBundleSchema
>;
