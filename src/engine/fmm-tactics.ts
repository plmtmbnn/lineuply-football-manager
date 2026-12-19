import {
  FMM_FORMATIONS,
  type FmmFormation,
  type FmmSlot,
  getFmmFormationById,
} from "./fmm-formations";
import { getRolesForPosition } from "./fmm-roles";
import { solveMaxWeightAssignment } from "./hungarian";
import { POSITION_DEFINITIONS, type PositionCode } from "./positions";

export type GameType = "fmm-2027" | "fm-2027";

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

export interface FmmSlotAssignment {
  slot: FmmSlot;
  keyPlayer: KeyPlayer | null;
  recommendedRole: string;
  fallbackRole: string;
  fitLevel: "natural" | "adjacent" | "out-of-position" | "auto";
  isOverridden: boolean;
}

export type TacticWarningKey =
  | "ifIwbClash"
  | "exposedWingBacks"
  | "targetForwardShortPass"
  | "highLineTraditionalGk";

export interface FormationFitSummary {
  formation: FmmFormation;
  fitScore: number;
}

export type TacticReasonKey =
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
  selectedFormation: FmmFormation;
  selectedFitScore: number | null;
  formationStatus: "kept" | "alternative-suggested";
  recommendedFormation: FmmFormation;
  recommendedFitScore: number | null;
  topFormations: FormationFitSummary[];
  assignments: FmmSlotAssignment[];
  instructions: FmmTeamInstructions;
  reasonKeys: TacticReasonKey[];
  warningKeys: TacticWarningKey[];
}

function scoreKeyPlayerForSlot(player: KeyPlayer, slot: FmmSlot): number {
  if (player.position === slot.position) {
    return player.preferredRole === slot.defaultRole ? 105 : 100;
  }
  const isGkMismatch =
    (player.position === "GK" && slot.position !== "GK") ||
    (player.position !== "GK" && slot.position === "GK");
  if (isGkMismatch) return 10;

  const adjacent = POSITION_DEFINITIONS[slot.position].adjacentPositions;
  if (adjacent.includes(player.position)) {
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
    scout.style === "wing-play" || scout.strength === "stronger";

  return assignments.map((item) => {
    if (item.keyPlayer) return item;

    let role = item.slot.defaultRole;
    const pos = item.slot.position;

    // Protect creative playmaker with a ball-winner or anchor in midfield
    if (hasPlaymaker && (pos === "DM" || pos === "MC")) {
      if (
        item.slot.defaultRole === "box-to-box-midfielder" ||
        item.slot.defaultRole === "central-midfielder"
      ) {
        role = "ball-winning-midfielder";
      } else if (pos === "DM") {
        role = "anchor";
      }
    }

    // Pull default wing-backs back against wing play or stronger sides; overlap inside forwards otherwise.
    if (pos === "DL" || pos === "DR") {
      if (needDefensiveFullBacks && role === "wing-back") {
        role = "full-back";
      } else if (pos === "DL" && hasInsideLeft && !needDefensiveFullBacks) {
        role = "wing-back";
      } else if (pos === "DR" && hasInsideRight && !needDefensiveFullBacks) {
        role = "wing-back";
      }
    }

    // Upgrade GK to sweeper-keeper behind a high offside line.
    if (
      pos === "GK" &&
      role === "goalkeeper" &&
      instructions.defensiveLine === "High" &&
      instructions.offsideTrap === "Yes"
    ) {
      role = "sweeper-keeper";
    }

    // Feed target forward with traditional wingers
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

export function detectTacticalWarnings(
  assignments: readonly FmmSlotAssignment[],
  instructions: FmmTeamInstructions,
): TacticWarningKey[] {
  const warnings: TacticWarningKey[] = [];
  const roleAt = (positions: readonly PositionCode[]) =>
    assignments.filter((a) => positions.includes(a.slot.position));

  const leftIf = roleAt(["AML"]).some(
    (a) => a.recommendedRole === "inside-forward",
  );
  const leftIwb = roleAt(["DL", "WBL"]).some(
    (a) => a.recommendedRole === "inverted-wing-back",
  );
  const rightIf = roleAt(["AMR"]).some(
    (a) => a.recommendedRole === "inside-forward",
  );
  const rightIwb = roleAt(["DR", "WBR"]).some(
    (a) => a.recommendedRole === "inverted-wing-back",
  );
  if ((leftIf && leftIwb) || (rightIf && rightIwb)) {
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

  return warnings;
}

export function recommendFmmTactics(params: {
  selectedFormationId: string;
  keyPlayers: readonly KeyPlayer[];
  scout: OpponentScout;
  weather: WeatherCondition;
  useMatchContext?: boolean;
  matchState?: MatchState;
  slotRoleOverrides?: Readonly<Record<string, string>>;
}): FmmTacticRecommendation {
  const {
    selectedFormationId,
    keyPlayers,
    scout,
    weather,
    useMatchContext = true,
    matchState = "level",
    slotRoleOverrides = {},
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
      if (!kp) {
        return {
          slot,
          keyPlayer: null,
          recommendedRole: slot.defaultRole,
          fallbackRole: pickFallbackRole(slot.defaultRole, slot.position),
          fitLevel: "auto",
          isOverridden: false,
        };
      }
      const fitLevel =
        kp.position === slot.position
          ? "natural"
          : POSITION_DEFINITIONS[slot.position].adjacentPositions.includes(
                kp.position,
              )
            ? "adjacent"
            : "out-of-position";

      const role = inferRoleFromTraits(kp, slot);
      return {
        slot,
        keyPlayer: kp,
        recommendedRole: role,
        fallbackRole: pickFallbackRole(role, slot.position),
        fitLevel,
        isOverridden: false,
      };
    },
  );

  // Build baseline FMM 13 team instructions
  const allTraits = new Set(keyPlayers.flatMap((p) => p.traits));
  let attackingTilt = 0;
  let defensiveTilt = 0;
  for (const kp of keyPlayers) {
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
  }

  let baseMentality: FmmMentality =
    selectedFormation.styleTag === "attacking"
      ? "Attacking"
      : selectedFormation.styleTag === "control"
        ? "Control"
        : "Balanced";

  if (
    selectedFormation.styleTag === "solid" &&
    defensiveTilt >= attackingTilt &&
    allTraits.has("fast")
  ) {
    baseMentality = "Counter";
  } else if (
    (selectedFormation.styleTag === "balanced" ||
      selectedFormation.styleTag === "wide") &&
    attackingTilt >= defensiveTilt + 2
  ) {
    baseMentality = allTraits.has("creative") ? "Control" : "Attacking";
  } else if (
    (selectedFormation.styleTag === "balanced" ||
      selectedFormation.styleTag === "solid") &&
    defensiveTilt >= attackingTilt + 2
  ) {
    baseMentality = allTraits.has("fast") ? "Counter" : "Defensive";
  }

  const reasonKeys: TacticReasonKey[] = [];
  if (hasKeyPlayers) {
    reasonKeys.push(
      formationStatus === "kept" ? "keepFormation" : "altFormation",
    );
  }

  const instructions: FmmTeamInstructions = {
    mentality: baseMentality,
    width:
      selectedFormation.styleTag === "wide"
        ? "Wide"
        : selectedFormation.id === "4-3-1-2" ||
            selectedFormation.id === "4-4-2-diamond"
          ? "Narrow"
          : "Balanced",
    tempo: allTraits.has("fast") ? "Fast" : "Normal",
    creativeFreedom: allTraits.has("creative") ? "Expressive" : "Balanced",
    defensiveLine: "Balanced",
    closingDown: "Own Half",
    tackling: "Normal",
    offsideTrap: "No",
    timeWasting: "No",
    finalThird: ["Work Into Box"],
    passingStyle: allTraits.has("creative") ? "Short" : "Mixed",
    passingFocus:
      selectedFormation.id === "4-3-1-2" ||
      selectedFormation.id === "4-4-2-diamond"
        ? "Central"
        : "Mixed",
    gkDistribution: allTraits.has("aerial") ? "Long" : "Short",
  };

  if (allTraits.has("creative")) reasonKeys.push("creativeCore");
  if (allTraits.has("fast")) reasonKeys.push("fastFrontline");
  if (allTraits.has("aerial")) reasonKeys.push("aerialThreat");

  if (useMatchContext) {
    // Opponent Strength adjustments
    if (scout.strength === "stronger") {
      instructions.mentality = "Counter";
      instructions.defensiveLine = "Deep";
      instructions.closingDown = "Own Area";
      instructions.passingStyle = "Direct";
      instructions.tempo = "Fast";
      instructions.gkDistribution = "Long";
      instructions.offsideTrap = "No";
      reasonKeys.push("strongerOpponent");
    } else if (scout.strength === "weaker") {
      instructions.mentality = "Attacking";
      instructions.defensiveLine = "High";
      instructions.closingDown = "All Over";
      instructions.offsideTrap = "Yes";
      reasonKeys.push("weakerOpponent");
    }

    // Opponent Style adjustments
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
        reasonKeys.push("deepLineCounter");
        break;
      case "high-press":
        if (scout.strength !== "weaker") {
          instructions.mentality = "Counter";
        }
        instructions.passingStyle = "Direct";
        instructions.tempo = "Fast";
        instructions.gkDistribution = "Long";
        instructions.finalThird = ["Through Balls", "Run At Defence"];
        reasonKeys.push("highPressCounter");
        break;
      case "counter-attack":
        if (instructions.mentality === "Attacking") {
          instructions.mentality = "Control";
        }
        instructions.defensiveLine = "Deep";
        instructions.offsideTrap = "No";
        instructions.closingDown = "Own Half";
        instructions.tackling = "Normal";
        reasonKeys.push("counterAttackGuard");
        break;
      case "wing-play":
        instructions.width = "Narrow";
        instructions.passingFocus = "Central";
        instructions.tackling = "Committed";
        reasonKeys.push("wingPlayGuard");
        break;
      case "central-possession":
        instructions.width = "Wide";
        instructions.closingDown = "All Over";
        instructions.passingFocus = "Both Flanks";
        reasonKeys.push("centralPossessionCounter");
        break;
      case "long-ball":
        instructions.defensiveLine = "Deep";
        instructions.closingDown = "Own Area";
        instructions.offsideTrap = "No";
        reasonKeys.push("longBallGuard");
        break;
      case "balanced":
        break;
    }

    // Weather adjustments
    if (weather === "wet") {
      instructions.passingStyle = "Direct";
      instructions.tackling = "Cautious";
      instructions.finalThird = Array.from(
        new Set([...instructions.finalThird, "Shoot On Sight"]),
      );
      reasonKeys.push("wetWeather");
    } else if (weather === "windy") {
      instructions.passingStyle = "Short";
      instructions.gkDistribution = "Short";
      instructions.finalThird = instructions.finalThird.filter(
        (x) => x !== "Early Crosses",
      );
      if (instructions.finalThird.length === 0) {
        instructions.finalThird = ["Work Into Box"];
      }
      reasonKeys.push("windyWeather");
    } else if (weather === "muddy") {
      instructions.passingStyle = "Direct";
      instructions.tempo = "Normal";
      instructions.gkDistribution = "Long";
      instructions.creativeFreedom = "Disciplined";
      instructions.finalThird = ["Early Crosses", "Shoot On Sight"];
      reasonKeys.push("muddyWeather");
    }

    if (matchState === "chasing") {
      instructions.mentality = "Overload";
      instructions.tempo = "Fast";
      instructions.defensiveLine = "High";
      instructions.closingDown = "All Over";
      instructions.timeWasting = "No";
      reasonKeys.push("chasingGoal");
    } else if (matchState === "protecting") {
      instructions.mentality =
        scout.strength === "stronger" ? "Contain" : "Defensive";
      instructions.defensiveLine = "Deep";
      instructions.closingDown = "Own Area";
      instructions.offsideTrap = "No";
      instructions.timeWasting = "Yes";
      instructions.tackling = weather === "wet" ? "Cautious" : "Normal";
      reasonKeys.push("protectingLead");
    }
  }

  const balancedAssignments = balanceUnassignedRoles(
    rawAssignments,
    effectiveScout,
    instructions,
  );

  const assignments = balancedAssignments.map((item) => {
    const override = slotRoleOverrides[item.slot.slotId];
    if (
      override &&
      override !== item.recommendedRole &&
      getRolesForPosition(item.slot.position).some((r) => r.id === override)
    ) {
      return {
        ...item,
        recommendedRole: override,
        fallbackRole: pickFallbackRole(override, item.slot.position),
        isOverridden: true,
      };
    }
    return item;
  });

  const warningKeys = detectTacticalWarnings(assignments, instructions);

  return {
    selectedFormation,
    selectedFitScore: selectedEval.fitScore,
    formationStatus,
    recommendedFormation: bestEval.formation,
    recommendedFitScore: bestEval.fitScore,
    topFormations,
    assignments,
    instructions,
    reasonKeys,
    warningKeys,
  };
}
