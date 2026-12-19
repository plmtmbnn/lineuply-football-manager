import { z } from "zod";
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
