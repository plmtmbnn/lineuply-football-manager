import { Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Card,
  PositionBadge,
  PrimaryButton,
  SectionTitle,
} from "../../components/ui/primitives";
import { recommendFmmTactics } from "../../engine/fmm-tactics";
import { getTranslations } from "../../i18n/translations";
import { useAppStore } from "../../store/useAppStore";

export function SummaryView() {
  const { setups, activeSetupId, language } = useAppStore();
  const t = getTranslations(language);
  const activeSetup = setups.find((s) => s.id === activeSetupId) ?? null;
  const [copied, setCopied] = useState(false);

  const rec = useMemo(() => {
    if (!activeSetup) return null;
    return recommendFmmTactics({
      selectedFormationId: activeSetup.selectedFormationId,
      keyPlayers: activeSetup.keyPlayers,
      scout: activeSetup.scout,
      weather: activeSetup.weather,
      useMatchContext: Boolean(activeSetup.useMatchContext),
      matchState: activeSetup.matchState ?? "level",
      slotRoleOverrides: activeSetup.slotRoleOverrides ?? {},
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

  const instructionRows: Array<[string, string]> = [
    [t.instructions.mentality, t.instructionValues[inst.mentality]],
    [t.instructions.width, t.instructionValues[inst.width]],
    [t.instructions.tempo, t.instructionValues[inst.tempo]],
    [t.instructions.creativeFreedom, t.instructionValues[inst.creativeFreedom]],
    [t.instructions.defensiveLine, t.instructionValues[inst.defensiveLine]],
    [t.instructions.closingDown, t.instructionValues[inst.closingDown]],
    [t.instructions.tackling, t.instructionValues[inst.tackling]],
    [t.instructions.offsideTrap, t.instructionValues[inst.offsideTrap]],
    [t.instructions.timeWasting, t.instructionValues[inst.timeWasting]],
    [
      t.instructions.finalThird,
      inst.finalThird.map((f) => t.instructionValues[f] ?? f).join(", "),
    ],
    [t.instructions.passingStyle, t.instructionValues[inst.passingStyle]],
    [t.instructions.passingFocus, t.instructionValues[inst.passingFocus]],
    [t.instructions.gkDistribution, t.instructionValues[inst.gkDistribution]],
  ];

  async function handleCopy() {
    if (!activeSetup || !rec) return;
    const lines = [
      `LINEUPLY — ${activeSetup.name} (${t.app.fmm2027})`,
      `Formation: ${rec.selectedFormation.name}${rec.selectedFitScore === null ? "" : ` (${rec.selectedFitScore.toFixed(0)}% fit)`}`,
      activeSetup.useMatchContext
        ? `State: ${t.matchStates[activeSetup.matchState ?? "level"]} | Scout: ${t.opponentStyles[activeSetup.scout.style]} (${t.opponentStrengths[activeSetup.scout.strength]}) | Weather: ${t.weatherConditions[activeSetup.weather]}`
        : `Mode: ${t.assistant.matchContextOff}`,
      "",
      "Roles:",
      ...rec.assignments.map((a) => {
        const roleName =
          t.roleGuides[a.recommendedRole]?.name ?? a.recommendedRole;
        const player = a.keyPlayer?.name ? ` [${a.keyPlayer.name}]` : "";
        return `- ${a.slot.label}: ${roleName}${player}`;
      }),
      "",
      "Team Instructions:",
      ...instructionRows.map(([k, v]) => `- ${k}: ${v}`),
    ];
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-5">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-[#9CA396]">{activeSetup.name}</div>
          <div className="mt-1 font-display text-4xl font-extrabold text-[#B8FF00]">
            {rec.selectedFormation.name}
          </div>
          <div className="mt-1 text-xs text-[#9CA396]">
            {activeSetup.useMatchContext
              ? `${t.matchStates[activeSetup.matchState ?? "level"]} · ${t.opponentStyles[activeSetup.scout.style]} · ${t.opponentStrengths[activeSetup.scout.strength]} · ${t.weatherConditions[activeSetup.weather]}`
              : t.assistant.matchContextOff}
          </div>
        </div>
        <PrimaryButton onClick={() => void handleCopy()}>
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? t.summaryPage.copied : t.summaryPage.copyButton}
        </PrimaryButton>
      </Card>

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
                    <div className="text-sm font-medium text-[#F4F5F0]">
                      {t.roleGuides[a.recommendedRole]?.name ??
                        a.recommendedRole}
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
                    {a.keyPlayer.name || a.keyPlayer.position}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle>{t.summaryPage.instructionsHeader}</SectionTitle>
          <div className="divide-y divide-[#262A1E]">
            {instructionRows.map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
              >
                <span className="text-xs text-[#9CA396]">{label}</span>
                <span className="text-xs font-bold text-[#F4F5F0]">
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
