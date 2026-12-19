import type { PositionCode } from "./positions";

export type RoleStyle = "defensive" | "support" | "attacking" | "playmaker";

export interface FmmRoleDefinition {
  id: string;
  compatiblePositions: readonly PositionCode[];
  style: RoleStyle;
  complementaryRoles: readonly string[];
}

export const FMM_ROLES: readonly FmmRoleDefinition[] = [
  {
    id: "goalkeeper",
    compatiblePositions: ["GK"],
    style: "defensive",
    complementaryRoles: ["central-defender", "no-nonsense-centre-back"],
  },
  {
    id: "sweeper-keeper",
    compatiblePositions: ["GK"],
    style: "support",
    complementaryRoles: ["ball-playing-defender"],
  },
  {
    id: "central-defender",
    compatiblePositions: ["DC"],
    style: "defensive",
    complementaryRoles: ["ball-playing-defender", "full-back"],
  },
  {
    id: "ball-playing-defender",
    compatiblePositions: ["DC"],
    style: "playmaker",
    complementaryRoles: ["central-defender", "sweeper-keeper"],
  },
  {
    id: "no-nonsense-centre-back",
    compatiblePositions: ["DC"],
    style: "defensive",
    complementaryRoles: ["central-defender", "goalkeeper"],
  },
  {
    id: "full-back",
    compatiblePositions: ["DL", "DR"],
    style: "defensive",
    complementaryRoles: ["inside-forward", "inverted-winger", "winger"],
  },
  {
    id: "wing-back",
    compatiblePositions: ["DL", "DR", "WBL", "WBR"],
    style: "attacking",
    complementaryRoles: ["inside-forward", "anchor", "ball-winning-midfielder"],
  },
  {
    id: "inverted-wing-back",
    compatiblePositions: ["DL", "DR", "WBL", "WBR"],
    style: "support",
    complementaryRoles: ["winger", "mezzala"],
  },
  {
    id: "defensive-midfielder",
    compatiblePositions: ["DM"],
    style: "defensive",
    complementaryRoles: ["advanced-playmaker", "box-to-box-midfielder"],
  },
  {
    id: "anchor",
    compatiblePositions: ["DM"],
    style: "defensive",
    complementaryRoles: ["wing-back", "advanced-playmaker", "mezzala"],
  },
  {
    id: "deep-lying-playmaker",
    compatiblePositions: ["DM", "MC"],
    style: "playmaker",
    complementaryRoles: ["ball-winning-midfielder", "box-to-box-midfielder"],
  },
  {
    id: "ball-winning-midfielder",
    compatiblePositions: ["DM", "MC"],
    style: "defensive",
    complementaryRoles: ["advanced-playmaker", "deep-lying-playmaker"],
  },
  {
    id: "box-to-box-midfielder",
    compatiblePositions: ["MC"],
    style: "support",
    complementaryRoles: ["deep-lying-playmaker", "anchor"],
  },
  {
    id: "central-midfielder",
    compatiblePositions: ["MC"],
    style: "support",
    complementaryRoles: ["advanced-playmaker", "ball-winning-midfielder"],
  },
  {
    id: "mezzala",
    compatiblePositions: ["MC"],
    style: "attacking",
    complementaryRoles: ["anchor", "inverted-wing-back"],
  },
  {
    id: "advanced-playmaker",
    compatiblePositions: ["MC", "AMC", "AML", "AMR"],
    style: "playmaker",
    complementaryRoles: [
      "ball-winning-midfielder",
      "anchor",
      "advanced-forward",
    ],
  },
  {
    id: "winger",
    compatiblePositions: ["ML", "MR", "AML", "AMR"],
    style: "attacking",
    complementaryRoles: ["full-back", "target-forward", "poacher"],
  },
  {
    id: "inverted-winger",
    compatiblePositions: ["ML", "MR", "AML", "AMR"],
    style: "attacking",
    complementaryRoles: ["wing-back", "full-back"],
  },
  {
    id: "inside-forward",
    compatiblePositions: ["AML", "AMR"],
    style: "attacking",
    complementaryRoles: ["wing-back", "full-back", "deep-lying-forward"],
  },
  {
    id: "shadow-striker",
    compatiblePositions: ["AMC"],
    style: "attacking",
    complementaryRoles: ["deep-lying-forward", "target-forward"],
  },
  {
    id: "advanced-forward",
    compatiblePositions: ["ST"],
    style: "attacking",
    complementaryRoles: ["advanced-playmaker", "deep-lying-forward"],
  },
  {
    id: "deep-lying-forward",
    compatiblePositions: ["ST"],
    style: "support",
    complementaryRoles: ["inside-forward", "shadow-striker", "poacher"],
  },
  {
    id: "pressing-forward",
    compatiblePositions: ["ST"],
    style: "attacking",
    complementaryRoles: ["box-to-box-midfielder", "ball-winning-midfielder"],
  },
  {
    id: "poacher",
    compatiblePositions: ["ST"],
    style: "attacking",
    complementaryRoles: ["winger", "deep-lying-forward", "advanced-playmaker"],
  },
  {
    id: "target-forward",
    compatiblePositions: ["ST"],
    style: "support",
    complementaryRoles: ["winger", "shadow-striker", "poacher"],
  },
];

export function getFmmRoleById(roleId: string): FmmRoleDefinition | undefined {
  return FMM_ROLES.find((r) => r.id === roleId);
}

export function getRolesForPosition(pos: PositionCode): FmmRoleDefinition[] {
  return FMM_ROLES.filter((r) => r.compatiblePositions.includes(pos));
}
