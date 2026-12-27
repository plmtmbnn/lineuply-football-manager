import {
  FMM_FORMATIONS,
  type FmmFormation,
  type FmmSlot,
  getFmmFormationById,
} from "./fmm-formations";
import {
  getFmmRoleById,
  getRolesForPosition,
  type RoleStyle,
} from "./fmm-roles";
import { solveMaxWeightAssignment } from "./hungarian";
import {
  getPositionGroup,
  POSITION_DEFINITIONS,
  type PositionCode,
} from "./positions";

export type GameType = "fmm-2027" | "fm-2027";

export const TACTICAL_STYLES = [
  "auto",
  "high-press",
  "possession",
  "waiting-counter",
  "full-defensive",
  "direct-physical",
] as const;

export type TacticalStyle = (typeof TACTICAL_STYLES)[number];

export type PlayerTrait =
  | "fast"
  | "creative"
  | "aerial"
  | "ball-winner"
  | "clinical"
  | "workhorse"
  | "solid-defender";

export interface KeyPlayer {
  id: string;
  name: string;
  position: PositionCode;
  preferredRole?: string;
  traits: PlayerTrait[];
}

export type OpponentStyle =
  | "balanced"
  | "deep-line"
  | "high-press"
  | "counter-attack"
  | "wing-play"
  | "central-possession"
  | "long-ball";

export type OpponentStrength = "weaker" | "equal" | "stronger";

export type WeatherCondition = "dry" | "wet" | "windy" | "muddy";

export type MatchState = "level" | "chasing" | "protecting";

export interface OpponentScout {
  style: OpponentStyle;
  strength: OpponentStrength;
}

export type FmmMentality =
  | "Overload"
  | "Attacking"
  | "Control"
  | "Balanced"
  | "Counter"
  | "Defensive"
  | "Contain";

export type FmmWidth = "Narrow" | "Balanced" | "Wide";
export type FmmTempo = "Slow" | "Normal" | "Fast";
export type FmmCreativeFreedom = "Disciplined" | "Balanced" | "Expressive";
export type FmmDefensiveLine = "Deep" | "Balanced" | "High";
export type FmmClosingDown = "Own Area" | "Own Half" | "All Over";
export type FmmTackling = "Cautious" | "Normal" | "Committed";
export type FmmYesNo = "Yes" | "No";
export type FmmPassingStyle = "Short" | "Mixed" | "Direct" | "Long";
export type FmmPassingFocus =
  "Mixed" | "Left" | "Right" | "Both Flanks" | "Central";
export type FmmGkDistribution = "Short" | "Mixed" | "Long";
export type FmmFinalThird =
  | "Work Into Box"
  | "Through Balls"
  | "Look For Overlap"
  | "Early Crosses"
  | "Run At Defence"
  | "Shoot On Sight";

export const MENTALITY_OPTIONS: readonly FmmMentality[] = [
  "Contain",
  "Defensive",
  "Counter",
  "Balanced",
  "Control",
  "Attacking",
  "Overload",
];
export const WIDTH_OPTIONS: readonly FmmWidth[] = [
  "Narrow",
  "Balanced",
  "Wide",
];
export const TEMPO_OPTIONS: readonly FmmTempo[] = ["Slow", "Normal", "Fast"];
export const CREATIVE_FREEDOM_OPTIONS: readonly FmmCreativeFreedom[] = [
  "Disciplined",
  "Balanced",
  "Expressive",
];
export const DEFENSIVE_LINE_OPTIONS: readonly FmmDefensiveLine[] = [
  "Deep",
  "Balanced",
  "High",
];
export const CLOSING_DOWN_OPTIONS: readonly FmmClosingDown[] = [
  "Own Area",
  "Own Half",
  "All Over",
];
export const TACKLING_OPTIONS: readonly FmmTackling[] = [
  "Cautious",
  "Normal",
  "Committed",
];
export const YES_NO_OPTIONS: readonly FmmYesNo[] = ["Yes", "No"];
export const PASSING_STYLE_OPTIONS: readonly FmmPassingStyle[] = [
  "Short",
  "Mixed",
  "Direct",
  "Long",
];
export const PASSING_FOCUS_OPTIONS: readonly FmmPassingFocus[] = [
  "Mixed",
  "Left",
  "Right",
  "Both Flanks",
  "Central",
];
export const GK_DISTRIBUTION_OPTIONS: readonly FmmGkDistribution[] = [
  "Short",
  "Mixed",
  "Long",
];
export const FINAL_THIRD_OPTIONS: readonly FmmFinalThird[] = [
  "Work Into Box",
  "Through Balls",
  "Look For Overlap",
  "Early Crosses",
  "Run At Defence",
  "Shoot On Sight",
];

export interface FmmTeamInstructions {
  mentality: FmmMentality;
  width: FmmWidth;
  tempo: FmmTempo;
  creativeFreedom: FmmCreativeFreedom;
  defensiveLine: FmmDefensiveLine;
  closingDown: FmmClosingDown;
  tackling: FmmTackling;
  offsideTrap: FmmYesNo;
  timeWasting: FmmYesNo;
  finalThird: FmmFinalThird[];
  passingStyle: FmmPassingStyle;
  passingFocus: FmmPassingFocus;
  gkDistribution: FmmGkDistribution;
}

export type InstructionKey = keyof FmmTeamInstructions;
export type InstructionOverrides = Partial<FmmTeamInstructions>;

export interface FmmSlotAssignment {
  slot: FmmSlot;
  keyPlayer: KeyPlayer | null;
  recommendedRole: string;
  fallbackRole: string;
  fitLevel: "natural" | "adjacent" | "out-of-position" | "auto";
  isOverridden: boolean;
}

export type DutyBalance = Record<RoleStyle, number>;

export interface SynergyPair {
  fromSlotId: string;
  toSlotId: string;
  fromRole: string;
  toRole: string;
}

export type TacticWarningKey =
  | "ifIwbClash"
  | "exposedWingBacks"
  | "targetForwardShortPass"
  | "highLineTraditionalGk"
  | "highLineCounterRisk"
  | "lowBlockAllOverPress"
  | "noMidfieldShield"
  | "shortPassHeavyPitch"
  | "overcrowdedPlaymakers";

export interface FormationFitSummary {
  formation: FmmFormation;
  fitScore: number;
}

export type TacticReasonKey =
  | "styleHighPress"
  | "stylePossession"
  | "styleWaitingCounter"
  | "styleFullDefensive"
  | "styleDirectPhysical"
  | "keepFormation"
  | "altFormation"
  | "deepLineCounter"
  | "highPressCounter"
  | "counterAttackGuard"
  | "wingPlayGuard"
  | "centralPossessionCounter"
  | "longBallGuard"
  | "strongerOpponent"
  | "weakerOpponent"
  | "wetWeather"
  | "windyWeather"
  | "muddyWeather"
  | "chasingGoal"
  | "protectingLead"
  | "creativeCore"
  | "fastFrontline"
  | "aerialThreat";

export interface FmmTacticRecommendation {
  tacticalStyle: TacticalStyle;
  selectedFormation: FmmFormation;
  selectedFitScore: number | null;
  formationStatus: "kept" | "alternative-suggested";
  recommendedFormation: FmmFormation;
  recommendedFitScore: number | null;
  topFormations: FormationFitSummary[];
  assignments: FmmSlotAssignment[];
  instructions: FmmTeamInstructions;
  overriddenInstructionKeys: InstructionKey[];
  dutyBalance: DutyBalance;
  synergyPairs: SynergyPair[];
  reasonKeys: TacticReasonKey[];
  warningKeys: TacticWarningKey[];
}

export const STYLE_BASELINES: Record<
  Exclude<TacticalStyle, "auto">,
  Omit<FmmTeamInstructions, "passingFocus" | "gkDistribution">
> = {
  "high-press": {
    mentality: "Attacking",
    width: "Balanced",
    tempo: "Fast",
    creativeFreedom: "Balanced",
    defensiveLine: "High",
    closingDown: "All Over",
    tackling: "Committed",
    offsideTrap: "Yes",
    timeWasting: "No",
    finalThird: ["Work Into Box", "Through Balls"],
    passingStyle: "Mixed",
  },
  possession: {
    mentality: "Control",
    width: "Balanced",
    tempo: "Slow",
    creativeFreedom: "Expressive",
    defensiveLine: "High",
    closingDown: "Own Half",
    tackling: "Normal",
    offsideTrap: "Yes",
    timeWasting: "No",
    finalThird: ["Work Into Box"],
    passingStyle: "Short",
  },
  "waiting-counter": {
    mentality: "Counter",
    width: "Balanced",
    tempo: "Fast",
    creativeFreedom: "Balanced",
    defensiveLine: "Balanced",
    closingDown: "Own Half",
    tackling: "Normal",
    offsideTrap: "No",
    timeWasting: "No",
    finalThird: ["Through Balls", "Run At Defence"],
    passingStyle: "Direct",
  },
  "full-defensive": {
    mentality: "Defensive",
    width: "Narrow",
    tempo: "Slow",
    creativeFreedom: "Disciplined",
    defensiveLine: "Deep",
    closingDown: "Own Area",
    tackling: "Cautious",
    offsideTrap: "No",
    timeWasting: "No",
    finalThird: ["Early Crosses"],
    passingStyle: "Direct",
  },
  "direct-physical": {
    mentality: "Attacking",
    width: "Wide",
    tempo: "Fast",
    creativeFreedom: "Disciplined",
    defensiveLine: "Balanced",
    closingDown: "Own Half",
    tackling: "Committed",
    offsideTrap: "No",
    timeWasting: "No",
    finalThird: ["Early Crosses", "Shoot On Sight"],
    passingStyle: "Long",
  },
};

function stepScale<T>(scale: readonly T[], current: T, delta: number): T {
  const idx = scale.indexOf(current);
  if (idx < 0) return current;
  const nextIdx = Math.max(0, Math.min(scale.length - 1, idx + delta));
  return scale[nextIdx] ?? current;
}

function scoreKeyPlayerForSlot(player: KeyPlayer, slot: FmmSlot): number {
  if (player.position === slot.position) {
    return player.preferredRole === slot.defaultRole ? 105 : 100;
  }
  const isGkMismatch =
    (player.position === "GK" && slot.position !== "GK") ||
    (player.position !== "GK" && slot.position === "GK");
  if (isGkMismatch) return 10;

  const slotDef = POSITION_DEFINITIONS[slot.position];
  if (slotDef.oppositeFlank === player.position) {
    return 78;
  }
  if (slotDef.adjacentPositions.includes(player.position)) {
    return 72;
  }
  return 28;
}

function evaluateFormationFit(
  keyPlayers: readonly KeyPlayer[],
  formation: FmmFormation,
): { fitScore: number | null; slotToPlayerIdx: number[] } {
  if (keyPlayers.length === 0) {
    return {
      fitScore: null,
      slotToPlayerIdx: new Array(formation.slots.length).fill(-1),
    };
  }

  const weights = formation.slots.map((slot) =>
    keyPlayers.map((kp) => scoreKeyPlayerForSlot(kp, slot)),
  );
  const slotToPlayerIdx = solveMaxWeightAssignment(weights);

  let matchedSum = 0;
  for (let s = 0; s < formation.slots.length; s++) {
    const pIdx = slotToPlayerIdx[s] ?? -1;
    if (pIdx >= 0) {
      matchedSum += Math.min(100, weights[s]?.[pIdx] ?? 0);
    }
  }

  const fitScore = Math.round((matchedSum / keyPlayers.length) * 10) / 10;
  return { fitScore, slotToPlayerIdx };
}

function inferRoleFromTraits(player: KeyPlayer, slot: FmmSlot): string {
  if (
    player.preferredRole &&
    getRolesForPosition(slot.position).some(
      (r) => r.id === player.preferredRole,
    )
  ) {
    return player.preferredRole;
  }
  const t = new Set(player.traits);

  if (slot.position === "GK") {
    return t.has("creative") ? "sweeper-keeper" : "goalkeeper";
  }
  if (slot.position === "DC") {
    if (t.has("creative")) return "ball-playing-defender";
    if (t.has("solid-defender") && !t.has("fast"))
      return "no-nonsense-centre-back";
    return "central-defender";
  }
  if (slot.position === "DL" || slot.position === "DR") {
    if (t.has("fast") || t.has("workhorse")) return "wing-back";
    return "full-back";
  }
  if (slot.position === "WBL" || slot.position === "WBR") {
    if (t.has("creative")) return "inverted-wing-back";
    return "wing-back";
  }
  if (slot.position === "DM") {
    if (t.has("creative")) return "deep-lying-playmaker";
    if (t.has("ball-winner")) return "ball-winning-midfielder";
    return "anchor";
  }
  if (slot.position === "MC") {
    if (t.has("creative")) return "advanced-playmaker";
    if (t.has("ball-winner")) return "ball-winning-midfielder";
    if (t.has("workhorse")) return "box-to-box-midfielder";
    return slot.defaultRole;
  }
  if (slot.position === "ML" || slot.position === "MR") {
    if (t.has("creative")) return "inverted-winger";
    return "winger";
  }
  if (slot.position === "AMC") {
    return t.has("clinical") ? "shadow-striker" : "advanced-playmaker";
  }
  if (slot.position === "AML" || slot.position === "AMR") {
    if (t.has("clinical")) return "inside-forward";
    if (t.has("creative")) return "inverted-winger";
    return "winger";
  }
  if (slot.position === "ST") {
    if (t.has("aerial")) return "target-forward";
    if (t.has("workhorse")) return "pressing-forward";
    if (t.has("creative")) return "deep-lying-forward";
    if (t.has("clinical") && !t.has("fast")) return "poacher";
    return "advanced-forward";
  }
  return slot.defaultRole;
}

const SAFE_FALLBACK_ORDER: readonly string[] = [
  "goalkeeper",
  "central-defender",
  "full-back",
  "defensive-midfielder",
  "central-midfielder",
  "box-to-box-midfielder",
  "winger",
  "inverted-winger",
  "advanced-forward",
  "deep-lying-forward",
];

function pickFallbackRole(primaryRole: string, position: PositionCode): string {
  const compatible = getRolesForPosition(position).map((r) => r.id);
  const candidates = compatible.filter((id) => id !== primaryRole);
  if (candidates.length === 0) return primaryRole;
  for (const safe of SAFE_FALLBACK_ORDER) {
    if (candidates.includes(safe)) return safe;
  }
  return candidates[0] ?? primaryRole;
}

function balanceUnassignedRoles(
  assignments: FmmSlotAssignment[],
  scout: OpponentScout,
  instructions: FmmTeamInstructions,
  tacticalStyle: TacticalStyle,
): FmmSlotAssignment[] {
  const hasPlaymaker = assignments.some(
    (a) =>
      a.recommendedRole === "advanced-playmaker" ||
      a.recommendedRole === "deep-lying-playmaker",
  );
  const hasInsideLeft = assignments.some(
    (a) => a.slot.position === "AML" && a.recommendedRole === "inside-forward",
  );
  const hasInsideRight = assignments.some(
    (a) => a.slot.position === "AMR" && a.recommendedRole === "inside-forward",
  );
  const hasTargetForward = assignments.some(
    (a) => a.recommendedRole === "target-forward",
  );
  const needDefensiveFullBacks =
    tacticalStyle === "full-defensive" ||
    scout.style === "wing-play" ||
    scout.strength === "stronger";

  return assignments.map((item) => {
    // Respect both assigned key players and explicit user role overrides.
    if (item.keyPlayer || item.isOverridden) return item;

    let role = item.recommendedRole;
    const pos = item.slot.position;

    if (tacticalStyle === "high-press") {
      if (pos === "ST" && role === "advanced-forward") {
        role = "pressing-forward";
      } else if (pos === "MC" && role === "central-midfielder") {
        role = "ball-winning-midfielder";
      }
    } else if (tacticalStyle === "full-defensive") {
      if (pos === "DC" && role === "ball-playing-defender") {
        role = "central-defender";
      } else if (pos === "DM" && role === "deep-lying-playmaker") {
        role = "anchor";
      }
    }

    // Protect creative playmaker with a ball-winner or anchor in midfield.
    if (hasPlaymaker && (pos === "DM" || pos === "MC")) {
      if (role === "box-to-box-midfielder" || role === "central-midfielder") {
        role = "ball-winning-midfielder";
      } else if (pos === "DM") {
        role = "anchor";
      }
    }

    // Pull default wing-backs back against wing play, stronger sides, or full-defensive style.
    if (pos === "DL" || pos === "DR") {
      if (needDefensiveFullBacks && role === "wing-back") {
        role = "full-back";
      } else if (pos === "DL" && hasInsideLeft && !needDefensiveFullBacks) {
        role = "wing-back";
      } else if (pos === "DR" && hasInsideRight && !needDefensiveFullBacks) {
        role = "wing-back";
      }
    }

    // Upgrade GK whenever defensive line is High so the engine never flags its own pick.
    if (
      pos === "GK" &&
      role === "goalkeeper" &&
      instructions.defensiveLine === "High"
    ) {
      role = "sweeper-keeper";
    }

    // Feed target forward with traditional wingers.
    if (
      hasTargetForward &&
      (pos === "AML" || pos === "AMR" || pos === "ML" || pos === "MR")
    ) {
      role = "winger";
    }

    return {
      ...item,
      recommendedRole: role,
      fallbackRole: pickFallbackRole(role, pos),
    };
  });
}

export function computeDutyBalance(
  assignments: readonly FmmSlotAssignment[],
): DutyBalance {
  const balance: DutyBalance = {
    defensive: 0,
    support: 0,
    attacking: 0,
    playmaker: 0,
  };
  for (const a of assignments) {
    const def = getFmmRoleById(a.recommendedRole);
    if (def) {
      balance[def.style] += 1;
    }
  }
  return balance;
}

export function computeSynergyPairs(
  assignments: readonly FmmSlotAssignment[],
): SynergyPair[] {
  const pairs: SynergyPair[] = [];
  for (let i = 0; i < assignments.length; i++) {
    const a = assignments[i];
    if (!a) continue;
    const roleA = getFmmRoleById(a.recommendedRole);
    if (!roleA) continue;
    for (let j = i + 1; j < assignments.length; j++) {
      const b = assignments[j];
      if (!b) continue;
      const roleB = getFmmRoleById(b.recommendedRole);
      if (!roleB) continue;
      const dist = Math.hypot(a.slot.x - b.slot.x, a.slot.y - b.slot.y);
      if (dist > 44) continue;
      const linked =
        roleA.complementaryRoles.includes(roleB.id) ||
        roleB.complementaryRoles.includes(roleA.id);
      if (linked) {
        pairs.push({
          fromSlotId: a.slot.slotId,
          toSlotId: b.slot.slotId,
          fromRole: a.recommendedRole,
          toRole: b.recommendedRole,
        });
      }
    }
  }
  return pairs;
}

export function detectTacticalWarnings(
  assignments: readonly FmmSlotAssignment[],
  instructions: FmmTeamInstructions,
  options?: {
    useMatchContext?: boolean;
    scout?: OpponentScout;
    weather?: WeatherCondition;
  },
): TacticWarningKey[] {
  const warnings: TacticWarningKey[] = [];
  const roleAt = (positions: readonly PositionCode[]) =>
    assignments.filter((a) => positions.includes(a.slot.position));

  const leftCutsIn = roleAt(["AML", "ML"]).some(
    (a) =>
      a.recommendedRole === "inside-forward" ||
      a.recommendedRole === "inverted-winger",
  );
  const leftIwb = roleAt(["DL", "WBL"]).some(
    (a) => a.recommendedRole === "inverted-wing-back",
  );
  const rightCutsIn = roleAt(["AMR", "MR"]).some(
    (a) =>
      a.recommendedRole === "inside-forward" ||
      a.recommendedRole === "inverted-winger",
  );
  const rightIwb = roleAt(["DR", "WBR"]).some(
    (a) => a.recommendedRole === "inverted-wing-back",
  );
  if ((leftCutsIn && leftIwb) || (rightCutsIn && rightIwb)) {
    warnings.push("ifIwbClash");
  }

  const wingBackCount = assignments.filter(
    (a) => a.recommendedRole === "wing-back",
  ).length;
  const dcCount = roleAt(["DC"]).length;
  const hasMidfieldCover = assignments.some(
    (a) =>
      a.recommendedRole === "anchor" ||
      a.recommendedRole === "defensive-midfielder" ||
      a.recommendedRole === "ball-winning-midfielder",
  );
  if (wingBackCount >= 2 && dcCount < 3 && !hasMidfieldCover) {
    warnings.push("exposedWingBacks");
  }

  if (
    assignments.some((a) => a.recommendedRole === "target-forward") &&
    instructions.passingStyle === "Short"
  ) {
    warnings.push("targetForwardShortPass");
  }

  if (
    instructions.defensiveLine === "High" &&
    roleAt(["GK"]).some((a) => a.recommendedRole === "goalkeeper")
  ) {
    warnings.push("highLineTraditionalGk");
  }

  const hasFastDefender = assignments.some(
    (a) =>
      getPositionGroup(a.slot.position) === "def" &&
      a.keyPlayer?.traits.includes("fast"),
  );
  const hasNcb = roleAt(["DC"]).some(
    (a) => a.recommendedRole === "no-nonsense-centre-back",
  );
  const scoutCounterThreat =
    Boolean(options?.useMatchContext) &&
    (options?.scout?.style === "counter-attack" ||
      options?.scout?.style === "long-ball");
  if (
    instructions.defensiveLine === "High" &&
    (scoutCounterThreat || (hasNcb && !hasFastDefender))
  ) {
    warnings.push("highLineCounterRisk");
  }

  if (
    (instructions.defensiveLine === "Deep" ||
      instructions.mentality === "Contain" ||
      instructions.mentality === "Defensive") &&
    instructions.closingDown === "All Over"
  ) {
    warnings.push("lowBlockAllOverPress");
  }

  if (
    (instructions.mentality === "Attacking" ||
      instructions.mentality === "Overload") &&
    !hasMidfieldCover
  ) {
    warnings.push("noMidfieldShield");
  }

  if (
    options?.useMatchContext &&
    (options?.weather === "muddy" || options?.weather === "wet") &&
    instructions.passingStyle === "Short"
  ) {
    warnings.push("shortPassHeavyPitch");
  }

  const playmakerCount = assignments.filter(
    (a) => getFmmRoleById(a.recommendedRole)?.style === "playmaker",
  ).length;
  if (playmakerCount >= 3) {
    warnings.push("overcrowdedPlaymakers");
  }

  return warnings;
}

export function recommendFmmTactics(params: {
  selectedFormationId: string;
  tacticalStyle?: TacticalStyle;
  keyPlayers: readonly KeyPlayer[];
  scout: OpponentScout;
  weather: WeatherCondition;
  useMatchContext?: boolean;
  matchState?: MatchState;
  slotRoleOverrides?: Readonly<Record<string, string>>;
  instructionOverrides?: InstructionOverrides;
}): FmmTacticRecommendation {
  const {
    selectedFormationId,
    tacticalStyle = "auto",
    keyPlayers,
    scout,
    weather,
    useMatchContext = true,
    matchState = "level",
    slotRoleOverrides = {},
    instructionOverrides = {},
  } = params;
  const effectiveScout: OpponentScout = useMatchContext
    ? scout
    : { style: "balanced", strength: "equal" };
  const selectedFormation =
    getFmmFormationById(selectedFormationId) ?? FMM_FORMATIONS[0];

  const evaluated = FMM_FORMATIONS.map((formation) => ({
    formation,
    ...evaluateFormationFit(keyPlayers, formation),
  })).sort((a, b) => (b.fitScore ?? -1) - (a.fitScore ?? -1));

  const selectedEval =
    evaluated.find((e) => e.formation.id === selectedFormation.id) ??
    evaluated[0];
  const bestEval = evaluated[0];
  const hasKeyPlayers = keyPlayers.length > 0;

  const formationStatus: "kept" | "alternative-suggested" =
    !hasKeyPlayers || (selectedEval.fitScore ?? 0) >= 70
      ? "kept"
      : "alternative-suggested";

  const topFormations: FormationFitSummary[] = hasKeyPlayers
    ? evaluated.slice(0, 3).map((item) => ({
        formation: item.formation,
        fitScore: item.fitScore ?? 0,
      }))
    : [];

  const rawAssignments: FmmSlotAssignment[] = selectedFormation.slots.map(
    (slot, idx) => {
      const pIdx = selectedEval.slotToPlayerIdx[idx] ?? -1;
      const kp = pIdx >= 0 ? (keyPlayers[pIdx] ?? null) : null;
      const override = slotRoleOverrides[slot.slotId];
      const hasValidOverride = Boolean(
        override &&
          getRolesForPosition(slot.position).some((r) => r.id === override),
      );

      if (!kp) {
        const baseRole = hasValidOverride
          ? (override as string)
          : slot.defaultRole;
        return {
          slot,
          keyPlayer: null,
          recommendedRole: baseRole,
          fallbackRole: pickFallbackRole(baseRole, slot.position),
          fitLevel: "auto",
          isOverridden: hasValidOverride,
        };
      }

      const slotDef = POSITION_DEFINITIONS[slot.position];
      const fitLevel =
        kp.position === slot.position
          ? "natural"
          : slotDef.oppositeFlank === kp.position ||
              slotDef.adjacentPositions.includes(kp.position)
            ? "adjacent"
            : "out-of-position";

      const inferredRole = inferRoleFromTraits(kp, slot);
      const role = hasValidOverride ? (override as string) : inferredRole;
      const isOverridden = hasValidOverride && override !== inferredRole;
      return {
        slot,
        keyPlayer: kp,
        recommendedRole: role,
        fallbackRole: pickFallbackRole(role, slot.position),
        fitLevel,
        isOverridden,
      };
    },
  );

  // Zone-scoped trait analysis avoids a CB's aerial/fast tag polluting attacking tempo or GK distribution.
  let attackingTilt = 0;
  let defensiveTilt = 0;
  let hasFrontlinePace = false;
  let hasPlaymakerCore = false;
  let hasAttAerial = false;

  for (const kp of keyPlayers) {
    const group = getPositionGroup(kp.position);
    if (
      kp.traits.includes("fast") ||
      kp.traits.includes("clinical") ||
      kp.traits.includes("creative")
    ) {
      attackingTilt += 1;
    }
    if (
      kp.traits.includes("ball-winner") ||
      kp.traits.includes("solid-defender")
    ) {
      defensiveTilt += 1;
    }
    if (kp.traits.includes("fast") && (group === "mid" || group === "att")) {
      hasFrontlinePace = true;
    }
    if (
      kp.traits.includes("creative") &&
      (group === "mid" || group === "att")
    ) {
      hasPlaymakerCore = true;
    }
    if (kp.traits.includes("aerial") && group === "att") {
      hasAttAerial = true;
    }
  }

  const narrowFormation =
    selectedFormation.id === "4-3-1-2" ||
    selectedFormation.id === "4-4-2-diamond";

  const instructions: FmmTeamInstructions =
    tacticalStyle === "auto"
      ? (() => {
          let baseMentality: FmmMentality =
            selectedFormation.styleTag === "attacking"
              ? "Attacking"
              : selectedFormation.styleTag === "control"
                ? "Control"
                : "Balanced";

          if (
            selectedFormation.styleTag === "solid" &&
            defensiveTilt >= attackingTilt &&
            hasFrontlinePace
          ) {
            baseMentality = "Counter";
          } else if (
            (selectedFormation.styleTag === "balanced" ||
              selectedFormation.styleTag === "wide") &&
            attackingTilt >= defensiveTilt + 2
          ) {
            baseMentality = hasPlaymakerCore ? "Control" : "Attacking";
          } else if (
            (selectedFormation.styleTag === "balanced" ||
              selectedFormation.styleTag === "solid") &&
            defensiveTilt >= attackingTilt + 2
          ) {
            baseMentality = hasFrontlinePace ? "Counter" : "Defensive";
          }

          return {
            mentality: baseMentality,
            width:
              selectedFormation.styleTag === "wide"
                ? "Wide"
                : narrowFormation
                  ? "Narrow"
                  : "Balanced",
            tempo: hasFrontlinePace ? "Fast" : "Normal",
            creativeFreedom: hasPlaymakerCore ? "Expressive" : "Balanced",
            defensiveLine: "Balanced",
            closingDown: "Own Half",
            tackling: "Normal",
            offsideTrap: "No",
            timeWasting: "No",
            finalThird: ["Work Into Box"],
            passingStyle: hasPlaymakerCore ? "Short" : "Mixed",
            passingFocus: narrowFormation ? "Central" : "Mixed",
            gkDistribution: hasAttAerial ? "Long" : "Short",
          };
        })()
      : (() => {
          const preset = STYLE_BASELINES[tacticalStyle];
          return {
            ...preset,
            finalThird: [...preset.finalThird],
            passingFocus: narrowFormation ? "Central" : "Mixed",
            gkDistribution:
              tacticalStyle === "direct-physical" || hasAttAerial
                ? "Long"
                : tacticalStyle === "possession"
                  ? "Short"
                  : tacticalStyle === "full-defensive"
                    ? "Long"
                    : "Mixed",
          };
        })();

  if (useMatchContext) {
    if (tacticalStyle === "auto") {
      // Preserve full adaptive behavior in auto mode.
      if (scout.strength === "stronger") {
        instructions.mentality = "Counter";
        instructions.defensiveLine = "Deep";
        instructions.closingDown = "Own Area";
        instructions.passingStyle = "Direct";
        instructions.tempo = "Fast";
        instructions.gkDistribution = "Long";
        instructions.offsideTrap = "No";
      } else if (scout.strength === "weaker") {
        instructions.mentality = "Attacking";
        instructions.defensiveLine = "High";
        instructions.closingDown = "All Over";
        instructions.offsideTrap = "Yes";
      }

      switch (scout.style) {
        case "deep-line":
          if (scout.strength !== "stronger") {
            instructions.mentality =
              instructions.mentality === "Control" ? "Attacking" : "Control";
          }
          instructions.width = "Wide";
          instructions.creativeFreedom = "Expressive";
          instructions.passingStyle = "Short";
          instructions.tempo = "Slow";
          instructions.finalThird = ["Work Into Box", "Look For Overlap"];
          break;
        case "high-press":
          if (scout.strength !== "weaker") {
            instructions.mentality = "Counter";
          }
          instructions.passingStyle = "Direct";
          instructions.tempo = "Fast";
          instructions.gkDistribution = "Long";
          instructions.finalThird = ["Through Balls", "Run At Defence"];
          break;
        case "counter-attack":
          if (instructions.mentality === "Attacking") {
            instructions.mentality = "Control";
          }
          instructions.defensiveLine = "Deep";
          instructions.offsideTrap = "No";
          instructions.closingDown = "Own Half";
          instructions.tackling = "Normal";
          break;
        case "wing-play":
          instructions.width = "Narrow";
          instructions.passingFocus = "Central";
          instructions.tackling = "Committed";
          break;
        case "central-possession":
          instructions.width = "Wide";
          instructions.closingDown = "All Over";
          instructions.passingFocus = "Both Flanks";
          break;
        case "long-ball":
          instructions.defensiveLine = "Deep";
          instructions.closingDown = "Own Area";
          instructions.offsideTrap = "No";
          break;
        case "balanced":
          break;
      }

      if (weather === "wet") {
        instructions.passingStyle = "Direct";
        instructions.tackling = "Cautious";
        instructions.finalThird = Array.from(
          new Set([...instructions.finalThird, "Shoot On Sight"]),
        );
      } else if (weather === "windy") {
        instructions.passingStyle = "Short";
        instructions.gkDistribution = "Short";
        instructions.finalThird = instructions.finalThird.filter(
          (x) => x !== "Early Crosses",
        );
        if (instructions.finalThird.length === 0) {
          instructions.finalThird = ["Work Into Box"];
        }
      } else if (weather === "muddy") {
        instructions.passingStyle = "Direct";
        instructions.tempo = "Normal";
        instructions.gkDistribution = "Long";
        instructions.creativeFreedom = "Disciplined";
        instructions.finalThird = ["Early Crosses", "Shoot On Sight"];
      }

      if (matchState === "chasing") {
        instructions.mentality = "Overload";
        instructions.tempo = "Fast";
        instructions.defensiveLine = "High";
        instructions.closingDown = "All Over";
        instructions.timeWasting = "No";
      } else if (matchState === "protecting") {
        instructions.mentality =
          scout.strength === "stronger" ? "Contain" : "Defensive";
        instructions.defensiveLine = "Deep";
        instructions.closingDown = "Own Area";
        instructions.offsideTrap = "No";
        instructions.timeWasting = "Yes";
        instructions.tackling = weather === "wet" ? "Cautious" : "Normal";
      }
    } else {
      // Nudge & Warn: preserve preferred style identity within <= 1 step for scout/weather.
      if (scout.strength === "stronger") {
        instructions.mentality = stepScale(
          MENTALITY_OPTIONS,
          instructions.mentality,
          -1,
        );
        instructions.defensiveLine = stepScale(
          DEFENSIVE_LINE_OPTIONS,
          instructions.defensiveLine,
          -1,
        );
      } else if (scout.strength === "weaker") {
        instructions.mentality = stepScale(
          MENTALITY_OPTIONS,
          instructions.mentality,
          1,
        );
        instructions.defensiveLine = stepScale(
          DEFENSIVE_LINE_OPTIONS,
          instructions.defensiveLine,
          1,
        );
      }

      switch (scout.style) {
        case "deep-line":
          instructions.width = stepScale(WIDTH_OPTIONS, instructions.width, 1);
          instructions.tempo = stepScale(TEMPO_OPTIONS, instructions.tempo, -1);
          if (!instructions.finalThird.includes("Look For Overlap")) {
            instructions.finalThird = [
              ...instructions.finalThird.slice(0, 2),
              "Look For Overlap",
            ];
          }
          break;
        case "high-press":
          instructions.passingStyle = stepScale(
            PASSING_STYLE_OPTIONS,
            instructions.passingStyle,
            1,
          );
          instructions.tempo = stepScale(TEMPO_OPTIONS, instructions.tempo, 1);
          break;
        case "counter-attack":
          instructions.defensiveLine = stepScale(
            DEFENSIVE_LINE_OPTIONS,
            instructions.defensiveLine,
            -1,
          );
          instructions.offsideTrap = "No";
          break;
        case "wing-play":
          instructions.width = stepScale(WIDTH_OPTIONS, instructions.width, -1);
          instructions.passingFocus = "Central";
          break;
        case "central-possession":
          instructions.width = stepScale(WIDTH_OPTIONS, instructions.width, 1);
          instructions.closingDown = stepScale(
            CLOSING_DOWN_OPTIONS,
            instructions.closingDown,
            1,
          );
          break;
        case "long-ball":
          instructions.defensiveLine = stepScale(
            DEFENSIVE_LINE_OPTIONS,
            instructions.defensiveLine,
            -1,
          );
          instructions.offsideTrap = "No";
          break;
        case "balanced":
          break;
      }

      if (weather === "wet") {
        instructions.passingStyle = stepScale(
          PASSING_STYLE_OPTIONS,
          instructions.passingStyle,
          1,
        );
        instructions.tackling = stepScale(
          TACKLING_OPTIONS,
          instructions.tackling,
          -1,
        );
      } else if (weather === "windy") {
        instructions.passingStyle = stepScale(
          PASSING_STYLE_OPTIONS,
          instructions.passingStyle,
          -1,
        );
        instructions.gkDistribution = "Short";
      } else if (weather === "muddy") {
        instructions.passingStyle = stepScale(
          PASSING_STYLE_OPTIONS,
          instructions.passingStyle,
          1,
        );
        instructions.creativeFreedom = stepScale(
          CREATIVE_FREEDOM_OPTIONS,
          instructions.creativeFreedom,
          -1,
        );
      }

      if (matchState === "chasing") {
        instructions.mentality = stepScale(
          MENTALITY_OPTIONS,
          instructions.mentality,
          2,
        );
        instructions.tempo = stepScale(TEMPO_OPTIONS, instructions.tempo, 1);
        instructions.closingDown = stepScale(
          CLOSING_DOWN_OPTIONS,
          instructions.closingDown,
          1,
        );
        instructions.timeWasting = "No";
      } else if (matchState === "protecting") {
        instructions.mentality = stepScale(
          MENTALITY_OPTIONS,
          instructions.mentality,
          -2,
        );
        instructions.defensiveLine = stepScale(
          DEFENSIVE_LINE_OPTIONS,
          instructions.defensiveLine,
          -1,
        );
        instructions.timeWasting = "Yes";
      }
    }
  }

  // Apply explicit manual instruction overrides last so the user owns final values.
  const overriddenInstructionKeys: InstructionKey[] = [];
  const scalarKeys: Array<Exclude<InstructionKey, "finalThird">> = [
    "mentality",
    "width",
    "tempo",
    "creativeFreedom",
    "defensiveLine",
    "closingDown",
    "tackling",
    "offsideTrap",
    "timeWasting",
    "passingStyle",
    "passingFocus",
    "gkDistribution",
  ];
  for (const key of scalarKeys) {
    const val = instructionOverrides[key];
    if (val !== undefined && val !== instructions[key]) {
      (instructions as unknown as Record<string, unknown>)[key] = val;
      overriddenInstructionKeys.push(key);
    }
  }
  if (
    instructionOverrides.finalThird &&
    instructionOverrides.finalThird.length > 0
  ) {
    const nextFinal = Array.from(
      new Set(instructionOverrides.finalThird),
    ).slice(0, 3);
    const same =
      nextFinal.length === instructions.finalThird.length &&
      nextFinal.every((v) => instructions.finalThird.includes(v));
    if (!same) {
      instructions.finalThird = nextFinal;
      overriddenInstructionKeys.push("finalThird");
    }
  }

  // Run rebalancing after user role overrides so unassigned slots support final picks.
  const assignments = balanceUnassignedRoles(
    rawAssignments,
    effectiveScout,
    instructions,
    tacticalStyle,
  );

  // Derive reasonKeys from final resolved state so explanations never contradict instructions.
  const reasonKeys: TacticReasonKey[] = [];
  if (tacticalStyle === "high-press") reasonKeys.push("styleHighPress");
  else if (tacticalStyle === "possession") reasonKeys.push("stylePossession");
  else if (tacticalStyle === "waiting-counter")
    reasonKeys.push("styleWaitingCounter");
  else if (tacticalStyle === "full-defensive")
    reasonKeys.push("styleFullDefensive");
  else if (tacticalStyle === "direct-physical")
    reasonKeys.push("styleDirectPhysical");

  if (hasKeyPlayers) {
    reasonKeys.push(
      formationStatus === "kept" ? "keepFormation" : "altFormation",
    );
  }
  if (
    hasPlaymakerCore &&
    (instructions.creativeFreedom === "Expressive" ||
      instructions.passingStyle === "Short")
  ) {
    reasonKeys.push("creativeCore");
  }
  if (hasFrontlinePace && instructions.tempo === "Fast") {
    reasonKeys.push("fastFrontline");
  }
  if (hasAttAerial && instructions.gkDistribution === "Long") {
    reasonKeys.push("aerialThreat");
  }

  if (useMatchContext) {
    if (
      scout.strength === "stronger" &&
      (instructions.defensiveLine === "Deep" ||
        instructions.mentality === "Counter" ||
        instructions.mentality === "Defensive" ||
        instructions.mentality === "Contain")
    ) {
      reasonKeys.push("strongerOpponent");
    } else if (
      scout.strength === "weaker" &&
      (instructions.mentality === "Attacking" ||
        instructions.mentality === "Overload" ||
        instructions.defensiveLine === "High")
    ) {
      reasonKeys.push("weakerOpponent");
    }

    if (
      scout.style === "deep-line" &&
      (instructions.width === "Wide" ||
        instructions.finalThird.includes("Look For Overlap"))
    ) {
      reasonKeys.push("deepLineCounter");
    } else if (
      scout.style === "high-press" &&
      (instructions.passingStyle === "Direct" ||
        instructions.passingStyle === "Long" ||
        instructions.tempo === "Fast")
    ) {
      reasonKeys.push("highPressCounter");
    } else if (
      scout.style === "counter-attack" &&
      instructions.defensiveLine !== "High" &&
      instructions.offsideTrap === "No"
    ) {
      reasonKeys.push("counterAttackGuard");
    } else if (
      scout.style === "wing-play" &&
      (instructions.width === "Narrow" ||
        instructions.passingFocus === "Central")
    ) {
      reasonKeys.push("wingPlayGuard");
    } else if (
      scout.style === "central-possession" &&
      (instructions.width === "Wide" || instructions.closingDown === "All Over")
    ) {
      reasonKeys.push("centralPossessionCounter");
    } else if (
      scout.style === "long-ball" &&
      instructions.defensiveLine !== "High"
    ) {
      reasonKeys.push("longBallGuard");
    }

    if (
      weather === "wet" &&
      (instructions.passingStyle !== "Short" ||
        instructions.tackling === "Cautious")
    ) {
      reasonKeys.push("wetWeather");
    } else if (weather === "windy" && instructions.gkDistribution === "Short") {
      reasonKeys.push("windyWeather");
    } else if (
      weather === "muddy" &&
      (instructions.passingStyle === "Direct" ||
        instructions.passingStyle === "Long")
    ) {
      reasonKeys.push("muddyWeather");
    }

    if (
      matchState === "chasing" &&
      (instructions.mentality === "Overload" ||
        instructions.mentality === "Attacking")
    ) {
      reasonKeys.push("chasingGoal");
    } else if (
      matchState === "protecting" &&
      instructions.timeWasting === "Yes"
    ) {
      reasonKeys.push("protectingLead");
    }
  }

  const warningKeys = detectTacticalWarnings(assignments, instructions, {
    useMatchContext,
    scout: effectiveScout,
    weather,
  });
  const dutyBalance = computeDutyBalance(assignments);
  const synergyPairs = computeSynergyPairs(assignments);

  return {
    tacticalStyle,
    selectedFormation,
    selectedFitScore: selectedEval.fitScore,
    formationStatus,
    recommendedFormation: bestEval.formation,
    recommendedFitScore: bestEval.fitScore,
    topFormations,
    assignments,
    instructions,
    overriddenInstructionKeys,
    dutyBalance,
    synergyPairs,
    reasonKeys,
    warningKeys,
  };
}
