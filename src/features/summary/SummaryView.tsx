import { AlertTriangle, Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Card,
  PositionBadge,
  PrimaryButton,
  SectionTitle,
} from "../../components/ui/primitives";
import {
  type InstructionKey,
  recommendFmmTactics,
} from "../../engine/fmm-tactics";
import { getTranslations } from "../../i18n/translations";
import { useAppStore } from "../../store/useAppStore";

export function SummaryView() {
  const { setups, activeSetupId, language } = useAppStore();
  const t = getTranslations(language);
  const activeSetup = setups.find((s) => s.id === activeSetupId) ?? null;
  const [copyState, setCopyState] = useState<"idle" | "ok" | "err">("idle");

  const rec = useMemo(() => {
    if (!activeSetup) return null;
    return recommendFmmTactics({
      selectedFormationId: activeSetup.selectedFormationId,
      tacticalStyle: activeSetup.tacticalStyle ?? "auto",
      keyPlayers: activeSetup.keyPlayers,
      scout: activeSetup.scout,
      weather: activeSetup.weather,
      useMatchContext: Boolean(activeSetup.useMatchContext),
      matchState: activeSetup.matchState ?? "level",
      slotRoleOverrides: activeSetup.slotRoleOverrides ?? {},
      instructionOverrides: activeSetup.instructionOverrides ?? {},
    });
  }, [activeSetup]);

  if (!activeSetup || !rec) {
    return (
      <Card className="p-6 text-center text-sm text-[#9CA396]">
        {t.assistant.emptyDesc}
      </Card>
    );
  }

  const inst = rec.instructions;
  const overriddenSet = new Set(rec.overriddenInstructionKeys);
  const styleMeta = t.tacticalStyles[rec.tacticalStyle];

  const instructionRows: Array<[InstructionKey, string, string]> = [
    [
      "mentality",
      t.instructions.mentality,
      t.instructionValues[inst.mentality],
    ],
    ["width", t.instructions.width, t.instructionValues[inst.width]],
    ["tempo", t.instructions.tempo, t.instructionValues[inst.tempo]],
    [
      "creativeFreedom",
      t.instructions.creativeFreedom,
      t.instructionValues[inst.creativeFreedom],
    ],
    [
      "defensiveLine",
      t.instructions.defensiveLine,
      t.instructionValues[inst.defensiveLine],
    ],
    [
      "closingDown",
      t.instructions.closingDown,
      t.instructionValues[inst.closingDown],
    ],
    ["tackling", t.instructions.tackling, t.instructionValues[inst.tackling]],
    [
      "offsideTrap",
      t.instructions.offsideTrap,
      t.instructionValues[inst.offsideTrap],
    ],
    [
      "timeWasting",
      t.instructions.timeWasting,
      t.instructionValues[inst.timeWasting],
    ],
    [
      "finalThird",
      t.instructions.finalThird,
      inst.finalThird.map((f) => t.instructionValues[f] ?? f).join(", "),
    ],
    [
      "passingStyle",
      t.instructions.passingStyle,
      t.instructionValues[inst.passingStyle],
    ],
    [
      "passingFocus",
      t.instructions.passingFocus,
      t.instructionValues[inst.passingFocus],
    ],
    [
      "gkDistribution",
      t.instructions.gkDistribution,
      t.instructionValues[inst.gkDistribution],
    ],
  ];

  async function handleCopy() {
    if (!activeSetup || !rec) return;
    const lines = [
      `LINEUPLY: ${activeSetup.name} (${t.app.fmm2027})`,
      `${t.summaryPage.styleLabel}: ${styleMeta.name}`,
      `Formation: ${rec.selectedFormation.name}${rec.selectedFitScore === null ? "" : ` (${rec.selectedFitScore.toFixed(0)}% fit)`}`,
      activeSetup.useMatchContext
        ? `State: ${t.matchStates[activeSetup.matchState ?? "level"]} | Scout: ${t.opponentStyles[activeSetup.scout.style]} (${t.opponentStrengths[activeSetup.scout.strength]}) | Weather: ${t.weatherConditions[activeSetup.weather]}`
        : `Mode: ${t.summaryPage.contextOffLabel}`,
      "",
      "Roles:",
      ...rec.assignments.map((a) => {
        const roleName =
          t.roleGuides[a.recommendedRole]?.name ?? a.recommendedRole;
        const custom = a.isOverridden ? ` [${t.assistant.customTag}]` : "";
        return `- ${a.slot.label}: ${roleName}${custom}`;
      }),
      "",
      "Team Instructions:",
      ...instructionRows.map(
        ([k, label, v]) =>
          `- ${label}: ${v}${overriddenSet.has(k) ? ` [${t.assistant.overriddenTag}]` : ""}`,
      ),
    ];

    if (rec.warningKeys.length > 0) {
      lines.push(
        "",
        `${t.summaryPage.warningsHeader}:`,
        ...rec.warningKeys.map((wk) => `- ${t.warnings[wk]}`),
      );
    }

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyState("ok");
    } catch {
      setCopyState("err");
    }
    setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-[#9CA396]">
            {activeSetup.name} · {t.summaryPage.styleLabel}:{" "}
            <strong className="text-[#F4F5F0]">{styleMeta.name}</strong>
          </div>
          <div className="mt-1 font-display text-4xl font-extrabold text-[#B8FF00]">
            {rec.selectedFormation.name}
          </div>
          <div className="mt-1 text-xs text-[#9CA396]">
            {activeSetup.useMatchContext
              ? `${t.matchStates[activeSetup.matchState ?? "level"]} · ${t.opponentStyles[activeSetup.scout.style]} · ${t.opponentStrengths[activeSetup.scout.strength]} · ${t.weatherConditions[activeSetup.weather]}`
              : t.summaryPage.contextOffLabel}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <PrimaryButton onClick={() => void handleCopy()}>
            {copyState === "ok" ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copyState === "ok"
              ? t.summaryPage.copied
              : t.summaryPage.copyButton}
          </PrimaryButton>
          {copyState === "err" && (
            <span className="text-[11px] text-[#F87171]">
              {t.summaryPage.copyError}
            </span>
          )}
        </div>
      </Card>

      {rec.warningKeys.length > 0 && (
        <Card className="border-[#EAB308]/40 bg-[#EAB308]/10">
          <SectionTitle
            action={
              <AlertTriangle
                className="h-4 w-4 text-[#FACC15]"
                aria-hidden="true"
              />
            }
          >
            {t.summaryPage.warningsHeader}
          </SectionTitle>
          <ul className="space-y-1.5 text-xs text-[#FACC15]">
            {rec.warningKeys.map((wk) => (
              <li key={wk} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]"
                />
                <span>{t.warnings[wk]}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <SectionTitle>{t.summaryPage.rolesHeader}</SectionTitle>
          <div className="divide-y divide-[#262A1E]">
            {rec.assignments.map((a) => (
              <div
                key={a.slot.slotId}
                className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2.5">
                  <PositionBadge
                    position={a.slot.label}
                    active={Boolean(a.keyPlayer)}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-[#F4F5F0]">
                      <span>
                        {t.roleGuides[a.recommendedRole]?.name ??
                          a.recommendedRole}
                      </span>
                      {a.isOverridden && (
                        <span className="rounded bg-[#EAB308]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#FACC15]">
                          {t.assistant.customTag}
                        </span>
                      )}
                    </div>
                    {a.fallbackRole !== a.recommendedRole && (
                      <div className="text-[11px] text-[#9CA396]">
                        {t.assistant.fallbackRoleLabel}{" "}
                        {t.roleGuides[a.fallbackRole]?.name ?? a.fallbackRole}
                      </div>
                    )}
                  </div>
                </div>
                {a.keyPlayer && (
                  <span className="text-xs font-semibold text-[#B8FF00]">
                    {a.keyPlayer.position}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle>{t.summaryPage.instructionsHeader}</SectionTitle>
          <div className="divide-y divide-[#262A1E]">
            {instructionRows.map(([key, label, value]) => (
              <div
                key={key}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 first:pt-0 last:pb-0"
              >
                <span className="text-xs text-[#9CA396]">{label}</span>
                <span className="flex flex-wrap items-center justify-end gap-1.5 text-right text-xs font-bold text-[#F4F5F0]">
                  {overriddenSet.has(key) && (
                    <span className="rounded bg-[#EAB308]/20 px-1.5 py-0.5 text-[9px] font-bold text-[#FACC15]">
                      {t.assistant.overriddenTag}
                    </span>
                  )}
                  {value}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
