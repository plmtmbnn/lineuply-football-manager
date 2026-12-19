import {
  AlertTriangle,
  ArrowRight,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { FmmPitch } from "../../components/pitch/FmmPitch";
import {
  Card,
  PositionBadge,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
} from "../../components/ui/primitives";
import { FMM_FORMATIONS } from "../../engine/fmm-formations";
import { getRolesForPosition } from "../../engine/fmm-roles";
import {
  type KeyPlayer,
  type MatchState,
  type OpponentStrength,
  type OpponentStyle,
  type PlayerTrait,
  recommendFmmTactics,
  type WeatherCondition,
} from "../../engine/fmm-tactics";
import { POSITION_CODES, type PositionCode } from "../../engine/positions";
import { getTranslations } from "../../i18n/translations";
import { useAppStore } from "../../store/useAppStore";

const ALL_TRAITS: readonly PlayerTrait[] = [
  "fast",
  "creative",
  "aerial",
  "ball-winner",
  "clinical",
  "workhorse",
  "solid-defender",
];

const OPPONENT_STYLES: readonly OpponentStyle[] = [
  "balanced",
  "deep-line",
  "high-press",
  "counter-attack",
  "wing-play",
  "central-possession",
  "long-ball",
];

const OPPONENT_STRENGTHS: readonly OpponentStrength[] = [
  "weaker",
  "equal",
  "stronger",
];

const WEATHERS: readonly WeatherCondition[] = ["dry", "wet", "windy", "muddy"];

const MATCH_STATES: readonly MatchState[] = ["level", "chasing", "protecting"];

export function AssistantView() {
  const {
    setups,
    activeSetupId,
    language,
    setFormation,
    addKeyPlayer,
    updateKeyPlayer,
    removeKeyPlayer,
    setScout,
    setWeather,
    setUseMatchContext,
    setMatchState,
    setSlotRoleOverride,
    restoreDemoSetup,
  } = useAppStore();

  const t = getTranslations(language);
  const activeSetup = setups.find((s) => s.id === activeSetupId) ?? null;

  const [addingPlayer, setAddingPlayer] = useState(false);
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [kpPos, setKpPos] = useState<PositionCode>("MC");
  const [kpRole, setKpRole] = useState("");
  const [kpTraits, setKpTraits] = useState<PlayerTrait[]>([]);
  const [inspectedSlotId, setInspectedSlotId] = useState<string | null>(null);

  const recommendation = useMemo(() => {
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

  if (!activeSetup || !recommendation) {
    return (
      <Card className="mx-auto mt-6 max-w-xl p-6 text-center">
        <Users className="mx-auto mb-3 h-8 w-8 text-[#B8FF00]" />
        <h2 className="font-display text-2xl font-bold text-[#F4F5F0]">
          {t.assistant.emptyTitle}
        </h2>
        <p className="mt-2 text-sm text-[#9CA396]">{t.assistant.emptyDesc}</p>
        <div className="mt-5 flex justify-center">
          <PrimaryButton onClick={() => void restoreDemoSetup()}>
            {t.assistant.loadDemo}
          </PrimaryButton>
        </div>
      </Card>
    );
  }

  const compatibleRoles = getRolesForPosition(kpPos);

  function toggleTrait(trait: PlayerTrait) {
    setKpTraits((prev) => {
      if (prev.includes(trait)) return prev.filter((x) => x !== trait);
      if (prev.length >= 3) return prev;
      return [...prev, trait];
    });
  }

  function resetPlayerForm() {
    setEditingPlayerId(null);
    setKpPos("MC");
    setKpRole("");
    setKpTraits([]);
    setAddingPlayer(false);
  }

  function startEditPlayer(kp: KeyPlayer) {
    setEditingPlayerId(kp.id);
    setKpPos(kp.position);
    setKpRole(kp.preferredRole ?? "");
    setKpTraits(kp.traits);
    setAddingPlayer(true);
  }

  async function handleSelectFormation(formationId: string) {
    setInspectedSlotId(null);
    await setFormation(formationId);
  }

  async function handleSaveKeyPlayer() {
    const payload = {
      name: "",
      position: kpPos,
      preferredRole: kpRole || undefined,
      traits: kpTraits,
    };
    if (editingPlayerId) {
      await updateKeyPlayer(editingPlayerId, payload);
    } else {
      await addKeyPlayer(payload);
    }
    resetPlayerForm();
  }

  const inspectedSlot = inspectedSlotId
    ? (recommendation?.assignments.find(
        (a) => a.slot.slotId === inspectedSlotId,
      ) ?? null)
    : null;
  const inspectedGuide = inspectedSlot
    ? t.roleGuides[inspectedSlot.recommendedRole]
    : null;
  const fallbackGuide = inspectedSlot
    ? t.roleGuides[inspectedSlot.fallbackRole]
    : null;

  return (
    <div className="space-y-5">
      {/* 1. Game Edition Selector */}
      <Card>
        <SectionTitle>{t.assistant.gameSelect}</SectionTitle>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-[#B8FF00] bg-[#B8FF00]/10 px-4 py-3">
            <span className="text-sm font-bold text-[#F4F5F0]">
              {t.app.fmm2027}
            </span>
            <span className="rounded-full bg-[#B8FF00] px-2.5 py-0.5 text-[11px] font-bold text-[#0A0B08]">
              Active
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#262A1E] bg-[#1C1F16] px-4 py-3 opacity-60">
            <span className="text-sm font-medium text-[#9CA396]">
              {t.app.fm2027}
            </span>
            <span className="rounded-full border border-[#2B3022] px-2.5 py-0.5 text-[11px] text-[#9CA396]">
              {t.app.comingSoon}
            </span>
          </div>
        </div>
      </Card>

      {/* 2. Formation & Key Players */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <SectionTitle
            action={
              <span className="font-display text-lg font-bold text-[#B8FF00]">
                {recommendation.selectedFitScore === null
                  ? "—"
                  : `${recommendation.selectedFitScore.toFixed(0)}% ${t.assistant.fitScore}`}
              </span>
            }
          >
            {t.assistant.formationTitle}
          </SectionTitle>

          <div className="flex flex-wrap gap-2">
            {FMM_FORMATIONS.map((f) => {
              const selected = f.id === activeSetup.selectedFormationId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => void handleSelectFormation(f.id)}
                  className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    selected
                      ? "bg-[#B8FF00] text-[#0A0B08]"
                      : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
                  }`}
                >
                  {f.name}
                </button>
              );
            })}
          </div>

          {recommendation.selectedFitScore === null ? (
            <p className="mt-3 text-xs text-[#9CA396]">
              {t.assistant.noKeyPlayersFit}
            </p>
          ) : recommendation.formationStatus === "kept" ? (
            <p className="mt-3 text-xs text-[#9CA396]">
              {t.assistant.keptPick}
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EAB308]/40 bg-[#EAB308]/10 px-3 py-2.5 text-xs text-[#FACC15]">
              <span>
                {t.assistant.betterFitSuggested}{" "}
                <strong>{recommendation.recommendedFormation.name}</strong> (
                {(recommendation.recommendedFitScore ?? 0).toFixed(0)}%)
              </span>
              <button
                type="button"
                onClick={() =>
                  void handleSelectFormation(
                    recommendation.recommendedFormation.id,
                  )
                }
                className="inline-flex items-center gap-1 rounded-full bg-[#B8FF00] px-3 py-1 text-[11px] font-bold text-[#0A0B08]"
              >
                {t.assistant.switchFormation}{" "}
                {recommendation.recommendedFormation.name}
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          )}

          {recommendation.topFormations.length > 0 && (
            <div className="mt-3 border-t border-[#262A1E] pt-3">
              <div className="mb-1.5 text-[11px] text-[#9CA396]">
                {t.assistant.topMatchesLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.topFormations.map((item) => (
                  <button
                    key={item.formation.id}
                    type="button"
                    onClick={() =>
                      void handleSelectFormation(item.formation.id)
                    }
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      item.formation.id === activeSetup.selectedFormationId
                        ? "border-[#B8FF00] bg-[#B8FF00]/15 text-[#B8FF00]"
                        : "border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
                    }`}
                  >
                    {item.formation.name} {item.fitScore.toFixed(0)}%
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-7">
          <SectionTitle
            action={
              (activeSetup.keyPlayers.length < 11 || editingPlayerId) && (
                <SecondaryButton
                  onClick={() => {
                    if (addingPlayer) {
                      resetPlayerForm();
                    } else {
                      setEditingPlayerId(null);
                      setAddingPlayer(true);
                    }
                  }}
                  className="px-3 py-1.5 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.assistant.addKeyPlayer}
                </SecondaryButton>
              )
            }
          >
            {t.assistant.keyPlayersTitle}
          </SectionTitle>
          <p className="mb-3 text-xs text-[#9CA396]">
            {t.assistant.keyPlayersHint}
          </p>

          {addingPlayer && (
            <div className="mb-4 space-y-3 rounded-xl border border-[#B8FF00]/40 bg-[#0A0B08] p-3.5">
              <div>
                <div className="mb-1.5 text-xs text-[#9CA396]">
                  {t.assistant.positionLabel}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POSITION_CODES.map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => {
                        setKpPos(pos);
                        setKpRole("");
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                        kpPos === pos
                          ? "bg-[#B8FF00] text-[#0A0B08]"
                          : "border border-[#262A1E] bg-[#141610] text-[#9CA396]"
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 text-xs text-[#9CA396]">
                  {t.assistant.preferredRoleLabel}
                </div>
                <select
                  aria-label={t.assistant.preferredRoleLabel}
                  value={kpRole}
                  onChange={(e) => setKpRole(e.target.value)}
                  className="w-full rounded-xl border border-[#262A1E] bg-[#141610] px-3 py-2 text-sm text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
                >
                  <option value="">{t.assistant.autoRole}</option>
                  {compatibleRoles.map((r) => (
                    <option key={r.id} value={r.id}>
                      {t.roleGuides[r.id]?.name ?? r.id}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1.5 text-xs text-[#9CA396]">
                  {t.assistant.traitsLabel}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_TRAITS.map((trait) => {
                    const selected = kpTraits.includes(trait);
                    return (
                      <button
                        key={trait}
                        type="button"
                        onClick={() => toggleTrait(trait)}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          selected
                            ? "bg-[#B8FF00] text-[#0A0B08]"
                            : "border border-[#262A1E] bg-[#141610] text-[#9CA396]"
                        }`}
                      >
                        {t.traits[trait]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <SecondaryButton onClick={resetPlayerForm}>
                  {t.assistant.cancel}
                </SecondaryButton>
                <PrimaryButton onClick={() => void handleSaveKeyPlayer()}>
                  {t.assistant.savePlayer}
                </PrimaryButton>
              </div>
            </div>
          )}

          {activeSetup.keyPlayers.length === 0 && !addingPlayer ? (
            <button
              type="button"
              onClick={() => setAddingPlayer(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2B3022] bg-[#0A0B08] py-5 text-xs font-semibold text-[#9CA396] hover:border-[#B8FF00]/60 hover:text-[#B8FF00]"
            >
              <Plus className="h-4 w-4" />
              {t.assistant.addKeyPlayer}
            </button>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              {activeSetup.keyPlayers.map((kp) => (
                <div
                  key={kp.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#262A1E] bg-[#1C1F16] px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <PositionBadge position={kp.position} active />
                      <span className="truncate text-sm font-semibold text-[#F4F5F0]">
                        {kp.preferredRole
                          ? (t.roleGuides[kp.preferredRole]?.name ??
                            kp.preferredRole)
                          : t.assistant.autoRole}
                      </span>
                    </div>
                    {kp.traits.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {kp.traits.map((tr) => (
                          <span
                            key={tr}
                            className="rounded-md bg-[#0A0B08] px-1.5 py-0.5 text-[10px] text-[#B8FF00]"
                          >
                            {t.traits[tr]}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEditPlayer(kp)}
                      aria-label={t.assistant.editKeyPlayer}
                      className="min-h-[36px] min-w-[36px] rounded-lg p-1.5 text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#B8FF00]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void removeKeyPlayer(kp.id)}
                      aria-label="Remove player"
                      className="min-h-[36px] min-w-[36px] rounded-lg p-1.5 text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#F87171]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* 3. Match-Day Scout & Weather (Optional / Triggered) */}
      <Card>
        <SectionTitle
          action={
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(activeSetup.useMatchContext)}
              onClick={() =>
                void setUseMatchContext(!activeSetup.useMatchContext)
              }
              className={`inline-flex min-h-[36px] items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                activeSetup.useMatchContext
                  ? "bg-[#B8FF00] text-[#0A0B08]"
                  : "border border-[#262A1E] bg-[#1C1F16] text-[#9CA396] hover:text-[#F4F5F0]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.assistant.useMatchContext}
            </button>
          }
        >
          {t.assistant.scoutWeatherTitle}
        </SectionTitle>
        {!activeSetup.useMatchContext ? (
          <p className="text-xs text-[#9CA396]">
            {t.assistant.matchContextOff}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-2 text-xs font-medium text-[#9CA396]">
                {t.assistant.matchStateLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MATCH_STATES.map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => void setMatchState(state)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      (activeSetup.matchState ?? "level") === state
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
                    }`}
                  >
                    {t.matchStates[state]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-[#9CA396]">
                {t.assistant.opponentStyle}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {OPPONENT_STYLES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() =>
                      void setScout({ ...activeSetup.scout, style })
                    }
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeSetup.scout.style === style
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
                    }`}
                  >
                    {t.opponentStyles[style]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-[#9CA396]">
                {t.assistant.opponentStrength}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {OPPONENT_STRENGTHS.map((strength) => (
                  <button
                    key={strength}
                    type="button"
                    onClick={() =>
                      void setScout({ ...activeSetup.scout, strength })
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activeSetup.scout.strength === strength
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
                    }`}
                  >
                    {t.opponentStrengths[strength]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-[#9CA396]">
                {t.assistant.weatherLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {WEATHERS.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => void setWeather(w)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeSetup.weather === w
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
                    }`}
                  >
                    {t.weatherConditions[w]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* 4. Pitch Roles + 13 FMM Team Instructions */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <SectionTitle>
            {t.assistant.pitchTitle} ({recommendation.selectedFormation.name})
          </SectionTitle>
          <FmmPitch
            assignments={recommendation.assignments}
            t={t}
            selectedSlotId={inspectedSlotId}
            onSelectSlot={(slotId) => setInspectedSlotId(slotId)}
          />
          {inspectedSlot && inspectedGuide && (
            <div className="mt-3 rounded-xl border border-[#B8FF00]/40 bg-[#1C1F16] p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#B8FF00]">
                  {inspectedSlot.slot.label} · {inspectedGuide.name}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectedSlotId(null)}
                  className="text-[#9CA396] hover:text-[#F4F5F0]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-[#F4F5F0]">
                <strong>{t.rolesPage.whenToUse}:</strong>{" "}
                {inspectedGuide.whenToUse}
              </p>
              <p className="mt-1 text-[#9CA396]">
                <strong>{t.rolesPage.avoidWhen}:</strong>{" "}
                {inspectedGuide.avoidWhen}
              </p>
              {fallbackGuide &&
                inspectedSlot.fallbackRole !==
                  inspectedSlot.recommendedRole && (
                  <div className="mt-2 border-t border-[#262A1E] pt-2 text-[#F4F5F0]">
                    <span className="font-semibold text-[#B8FF00]">
                      {t.assistant.fallbackRoleLabel}{" "}
                    </span>
                    <span className="font-semibold">{fallbackGuide.name}</span>
                    <p className="mt-0.5 text-[#9CA396]">
                      {fallbackGuide.whenToUse}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          void setSlotRoleOverride(
                            inspectedSlot.slot.slotId,
                            inspectedSlot.fallbackRole,
                          )
                        }
                        className="rounded-full bg-[#B8FF00] px-3 py-1 text-[11px] font-bold text-[#0A0B08]"
                      >
                        {t.assistant.useFallbackBtn}
                      </button>
                      {inspectedSlot.isOverridden && (
                        <button
                          type="button"
                          onClick={() =>
                            void setSlotRoleOverride(
                              inspectedSlot.slot.slotId,
                              null,
                            )
                          }
                          className="rounded-full border border-[#2B3022] bg-[#141610] px-3 py-1 text-[11px] font-semibold text-[#F4F5F0]"
                        >
                          {t.assistant.resetRoleBtn}
                        </button>
                      )}
                    </div>
                  </div>
                )}
            </div>
          )}
        </Card>

        <div className="space-y-4 lg:col-span-7">
          <Card>
            <SectionTitle>{t.assistant.instructionsTitle}</SectionTitle>

            <div className="space-y-4">
              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.shapeGroup}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <InstructionCell
                    label={t.instructions.mentality}
                    value={
                      t.instructionValues[recommendation.instructions.mentality]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.width}
                    value={
                      t.instructionValues[recommendation.instructions.width]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.tempo}
                    value={
                      t.instructionValues[recommendation.instructions.tempo]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.creativeFreedom}
                    value={
                      t.instructionValues[
                        recommendation.instructions.creativeFreedom
                      ]
                    }
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.defenceGroup}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  <InstructionCell
                    label={t.instructions.defensiveLine}
                    value={
                      t.instructionValues[
                        recommendation.instructions.defensiveLine
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.closingDown}
                    value={
                      t.instructionValues[
                        recommendation.instructions.closingDown
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.tackling}
                    value={
                      t.instructionValues[recommendation.instructions.tackling]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.offsideTrap}
                    value={
                      t.instructionValues[
                        recommendation.instructions.offsideTrap
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.timeWasting}
                    value={
                      t.instructionValues[
                        recommendation.instructions.timeWasting
                      ]
                    }
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.attackGroup} &amp; {t.assistant.gkGroup}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <InstructionCell
                    label={t.instructions.passingStyle}
                    value={
                      t.instructionValues[
                        recommendation.instructions.passingStyle
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.passingFocus}
                    value={
                      t.instructionValues[
                        recommendation.instructions.passingFocus
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.gkDistribution}
                    value={
                      t.instructionValues[
                        recommendation.instructions.gkDistribution
                      ]
                    }
                  />
                  <InstructionCell
                    label={t.instructions.finalThird}
                    value={recommendation.instructions.finalThird
                      .map((f) => t.instructionValues[f] ?? f)
                      .join(", ")}
                  />
                </div>
              </div>
            </div>
          </Card>

          {recommendation.warningKeys.length > 0 && (
            <Card className="border-[#EAB308]/40 bg-[#EAB308]/10">
              <SectionTitle
                action={<AlertTriangle className="h-4 w-4 text-[#FACC15]" />}
              >
                {t.assistant.warningsTitle}
              </SectionTitle>
              <ul className="space-y-1.5 text-xs text-[#FACC15]">
                {recommendation.warningKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]" />
                    <span>{t.warnings[key]}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {recommendation.reasonKeys.length > 0 && (
            <Card>
              <SectionTitle>{t.assistant.whyTitle}</SectionTitle>
              <ul className="space-y-1.5 text-xs text-[#F4F5F0]">
                {recommendation.reasonKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8FF00]" />
                    <span>{t.reasons[key]}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function InstructionCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#262A1E] bg-[#1C1F16] p-2.5">
      <div className="text-[11px] text-[#9CA396]">{label}</div>
      <div className="mt-1 text-xs font-bold text-[#B8FF00]">{value}</div>
    </div>
  );
}
