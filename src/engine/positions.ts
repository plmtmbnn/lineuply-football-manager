export const POSITION_CODES = [
  "GK",
  "DL",
  "DC",
  "DR",
  "WBL",
  "WBR",
  "DM",
  "ML",
  "MC",
  "MR",
  "AML",
  "AMC",
  "AMR",
  "ST",
] as const;

export type PositionCode = (typeof POSITION_CODES)[number];
export type PositionGroup = "gk" | "def" | "mid" | "att";

export interface PositionDefinition {
  code: PositionCode;
  group: PositionGroup;
  adjacentPositions: readonly PositionCode[];
}

export const POSITION_DEFINITIONS: Record<PositionCode, PositionDefinition> = {
  GK: { code: "GK", group: "gk", adjacentPositions: [] },
  DC: { code: "DC", group: "def", adjacentPositions: ["DM", "DL", "DR"] },
  DL: { code: "DL", group: "def", adjacentPositions: ["WBL", "DC", "ML"] },
  DR: { code: "DR", group: "def", adjacentPositions: ["WBR", "DC", "MR"] },
  WBL: { code: "WBL", group: "def", adjacentPositions: ["DL", "ML", "AML"] },
  WBR: { code: "WBR", group: "def", adjacentPositions: ["DR", "MR", "AMR"] },
  DM: { code: "DM", group: "mid", adjacentPositions: ["MC", "DC"] },
  MC: {
    code: "MC",
    group: "mid",
    adjacentPositions: ["DM", "AMC", "ML", "MR"],
  },
  ML: { code: "ML", group: "mid", adjacentPositions: ["WBL", "AML", "MC"] },
  MR: { code: "MR", group: "mid", adjacentPositions: ["WBR", "AMR", "MC"] },
  AML: {
    code: "AML",
    group: "att",
    adjacentPositions: ["ML", "ST", "AMC", "WBL"],
  },
  AMR: {
    code: "AMR",
    group: "att",
    adjacentPositions: ["MR", "ST", "AMC", "WBR"],
  },
  AMC: {
    code: "AMC",
    group: "att",
    adjacentPositions: ["MC", "ST", "AML", "AMR"],
  },
  ST: { code: "ST", group: "att", adjacentPositions: ["AMC", "AML", "AMR"] },
};

export function getPositionGroup(code: PositionCode): PositionGroup {
  return POSITION_DEFINITIONS[code].group;
}
