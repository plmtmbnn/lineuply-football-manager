import { describe, expect, it } from "vitest";
import { FMM_FORMATIONS } from "../fmm-formations";
import {
  detectTacticalWarnings,
  type KeyPlayer,
  recommendFmmTactics,
} from "../fmm-tactics";
import { solveMaxWeightAssignment } from "../hungarian";

describe("FMM 2027 Tactical Assistant Engine", () => {
  const sampleKeyPlayers: KeyPlayer[] = [
    {
      id: "k1",
      name: "Playmaker",
      position: "MC",
      preferredRole: "advanced-playmaker",
      traits: ["creative"],
    },
    {
      id: "k2",
      name: "Winger",
      position: "AML",
      preferredRole: "inside-forward",
      traits: ["fast", "clinical"],
    },
    {
      id: "k3",
      name: "Striker",
      position: "ST",
      preferredRole: "advanced-forward",
      traits: ["fast"],
    },
    {
      id: "k4",
      name: "Anchor",
      position: "DM",
      preferredRole: "anchor",
      traits: ["ball-winner"],
    },
  ];

  it("keeps selected formation when key players fit naturally (>= 70%)", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    expect(rec.formationStatus).toBe("kept");
    expect(rec.selectedFitScore).toBe(100);
    expect(rec.assignments).toHaveLength(11);
  });

  it("suggests alternative formation when key players clash with selected formation", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-4-2", // has no AML or DM
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    expect(rec.selectedFitScore).toBeLessThan(90);
    expect(rec.recommendedFormation.id).toBe("4-3-3-dm-wide");
  });

  it("balances unassigned slots around key players (Inside Forward -> Wing-Back)", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    const dl = rec.assignments.find((a) => a.slot.slotId === "dl");
    expect(dl?.recommendedRole).toBe("wing-back");
  });

  it("adjusts all relevant instructions for Deep Line opponent and Wet weather", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "deep-line", strength: "equal" },
      weather: "wet",
    });

    expect(rec.instructions.width).toBe("Wide");
    expect(rec.instructions.passingStyle).toBe("Direct");
    expect(rec.instructions.tackling).toBe("Cautious");
    expect(rec.instructions.finalThird).toContain("Work Into Box");
    expect(rec.instructions.finalThird).toContain("Shoot On Sight");
    expect(rec.reasonKeys).toContain("deepLineCounter");
    expect(rec.reasonKeys).toContain("wetWeather");
  });

  it("adjusts for Stronger opponent + High Press", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-2-3-1-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "high-press", strength: "stronger" },
      weather: "dry",
    });

    expect(rec.instructions.mentality).toBe("Counter");
    expect(rec.instructions.defensiveLine).toBe("Deep");
    expect(rec.instructions.passingStyle).toBe("Direct");
    expect(rec.instructions.gkDistribution).toBe("Long");
  });

  it("solves global maximum-weight assignment via Hungarian algorithm", () => {
    expect(
      solveMaxWeightAssignment([
        [100, 95],
        [90, 10],
      ]),
    ).toEqual([1, 0]);
  });

  it("ignores scout and weather when useMatchContext is false", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "deep-line", strength: "stronger" },
      weather: "wet",
      useMatchContext: false,
    });

    expect(rec.instructions.mentality).toBe("Control");
    expect(rec.instructions.tackling).toBe("Normal");
    expect(rec.reasonKeys).not.toContain("deepLineCounter");
    expect(rec.reasonKeys).not.toContain("wetWeather");
  });

  it("shifts baseline mentality to Defensive/Counter for defensive key players", () => {
    const defPlayers: KeyPlayer[] = [
      { id: "d1", name: "", position: "DC", traits: ["solid-defender"] },
      { id: "d2", name: "", position: "DM", traits: ["ball-winner"] },
      { id: "d3", name: "", position: "MC", traits: ["ball-winner"] },
    ];
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: defPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      useMatchContext: false,
    });
    expect(rec.instructions.mentality).toBe("Defensive");
  });

  it("provides a valid fallbackRole for every slot when primary role is unavailable", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    for (const a of rec.assignments) {
      expect(a.fallbackRole).toBeTruthy();
      expect(a.fallbackRole).not.toBe(a.recommendedRole);
    }
  });

  it("has unique formation IDs with 11 slots each", () => {
    const ids = FMM_FORMATIONS.map((f) => f.id);
    expect(new Set(ids).size).toBe(FMM_FORMATIONS.length);
    for (const f of FMM_FORMATIONS) {
      expect(f.slots).toHaveLength(11);
    }
  });

  it("returns null fit score and empty topFormations when no key players exist", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: [],
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    expect(rec.selectedFitScore).toBeNull();
    expect(rec.topFormations).toHaveLength(0);
    expect(rec.reasonKeys).not.toContain("keepFormation");
  });

  it("ignores incompatible preferredRole when key player is placed on an adjacent slot", () => {
    const players: KeyPlayer[] = [
      {
        id: "st1",
        name: "",
        position: "ST",
        preferredRole: "poacher",
        traits: ["fast"],
      },
      {
        id: "st2",
        name: "",
        position: "ST",
        preferredRole: "poacher",
        traits: ["fast"],
      },
    ];
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: players,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });

    const adjacentSlot = rec.assignments.find(
      (a) => a.keyPlayer && a.slot.position !== "ST",
    );
    expect(adjacentSlot).toBeDefined();
    expect(adjacentSlot?.recommendedRole).not.toBe("poacher");
  });

  it("applies matchState chasing and protecting instructions when useMatchContext is true", () => {
    const chasing = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      useMatchContext: true,
      matchState: "chasing",
    });
    expect(chasing.instructions.mentality).toBe("Overload");
    expect(chasing.instructions.timeWasting).toBe("No");
    expect(chasing.reasonKeys).toContain("chasingGoal");

    const protecting = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "stronger" },
      weather: "dry",
      useMatchContext: true,
      matchState: "protecting",
    });
    expect(protecting.instructions.mentality).toBe("Contain");
    expect(protecting.instructions.timeWasting).toBe("Yes");
    expect(protecting.reasonKeys).toContain("protectingLead");
  });

  it("upgrades GK to sweeper-keeper behind high offside line and pulls wing-backs back vs stronger", () => {
    const highLine = recommendFmmTactics({
      selectedFormationId: "4-4-2",
      keyPlayers: [],
      scout: { style: "balanced", strength: "weaker" },
      weather: "dry",
      useMatchContext: true,
    });
    expect(
      highLine.assignments.find((a) => a.slot.slotId === "gk")?.recommendedRole,
    ).toBe("sweeper-keeper");

    const vsStronger = recommendFmmTactics({
      selectedFormationId: "4-3-1-2",
      keyPlayers: [],
      scout: { style: "wing-play", strength: "stronger" },
      weather: "dry",
      useMatchContext: true,
    });
    expect(
      vsStronger.assignments.find((a) => a.slot.slotId === "dl")
        ?.recommendedRole,
    ).toBe("full-back");
    expect(
      vsStronger.assignments.find((a) => a.slot.slotId === "dr")
        ?.recommendedRole,
    ).toBe("full-back");
  });

  it("provides distinct fallbackRole for WBL/WBR slots", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "3-5-2",
      keyPlayers: [],
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
    });
    const wbl = rec.assignments.find((a) => a.slot.slotId === "wbl");
    const wbr = rec.assignments.find((a) => a.slot.slotId === "wbr");
    expect(wbl?.fallbackRole).toBe("inverted-wing-back");
    expect(wbr?.fallbackRole).toBe("inverted-wing-back");
  });

  it("applies valid slotRoleOverrides and ignores incompatible ones", () => {
    const rec = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      slotRoleOverrides: {
        gk: "goalkeeper",
        dl: "poacher",
      },
    });
    const gk = rec.assignments.find((a) => a.slot.slotId === "gk");
    const dl = rec.assignments.find((a) => a.slot.slotId === "dl");
    expect(gk?.recommendedRole).toBe("goalkeeper");
    expect(gk?.isOverridden).toBe(true);
    expect(dl?.recommendedRole).not.toBe("poacher");
    expect(dl?.isOverridden).toBe(false);
  });

  it("detects role synergy warnings", () => {
    const base = recommendFmmTactics({
      selectedFormationId: "4-3-3-dm-wide",
      keyPlayers: sampleKeyPlayers,
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      slotRoleOverrides: {
        dl: "inverted-wing-back",
        dm: "deep-lying-playmaker",
        mcl: "central-midfielder",
        dr: "wing-back",
        st: "target-forward",
        gk: "goalkeeper",
      },
    });

    const warnings = detectTacticalWarnings(base.assignments, {
      ...base.instructions,
      passingStyle: "Short",
      defensiveLine: "High",
    });
    expect(warnings).toContain("ifIwbClash");
    expect(warnings).toContain("targetForwardShortPass");
    expect(warnings).toContain("highLineTraditionalGk");

    const exposed = recommendFmmTactics({
      selectedFormationId: "4-3-1-2",
      keyPlayers: [],
      scout: { style: "balanced", strength: "equal" },
      weather: "dry",
      slotRoleOverrides: {
        mcl: "central-midfielder",
        mcr: "central-midfielder",
      },
    });
    expect(exposed.warningKeys).toContain("exposedWingBacks");
  });
});
