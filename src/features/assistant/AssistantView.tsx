import {
  AlertTriangle,
  ArrowRight,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FmmPitch } from "../../components/pitch/FmmPitch";
import {
  Card,
  PositionBadge,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
} from "../../components/ui/primitives";
import { FMM_FORMATIONS } from "../../engine/fmm-formations";
import { getFmmRoleById, getRolesForPosition } from "../../engine/fmm-roles";
import {
  CLOSING_DOWN_OPTIONS,
  CREATIVE_FREEDOM_OPTIONS,
  DEFENSIVE_LINE_OPTIONS,
  FINAL_THIRD_OPTIONS,
  type FmmFinalThird,
  type FmmTeamInstructions,
  GK_DISTRIBUTION_OPTIONS,
  type InstructionKey,
  type KeyPlayer,
  type MatchState,
  MENTALITY_OPTIONS,
  type OpponentStrength,
  type OpponentStyle,
  PASSING_FOCUS_OPTIONS,
  PASSING_STYLE_OPTIONS,
  type PlayerTrait,
  recommendFmmTactics,
  TACKLING_OPTIONS,
  TACTICAL_STYLES,
  TEMPO_OPTIONS,
  type WeatherCondition,
  WIDTH_OPTIONS,
  YES_NO_OPTIONS,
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

const SCALAR_OPTIONS: Record<
  Exclude<InstructionKey, "finalThird">,
  readonly string[]
> = {
  mentality: MENTALITY_OPTIONS,
  width: WIDTH_OPTIONS,
  tempo: TEMPO_OPTIONS,
  creativeFreedom: CREATIVE_FREEDOM_OPTIONS,
  defensiveLine: DEFENSIVE_LINE_OPTIONS,
  closingDown: CLOSING_DOWN_OPTIONS,
  tackling: TACKLING_OPTIONS,
  offsideTrap: YES_NO_OPTIONS,
  timeWasting: YES_NO_OPTIONS,
  passingStyle: PASSING_STYLE_OPTIONS,
  passingFocus: PASSING_FOCUS_OPTIONS,
  gkDistribution: GK_DISTRIBUTION_OPTIONS,
};

export function AssistantView() {
  const {
    setups,
    activeSetupId,
    language,
    setFormation,
    setTacticalStyle,
    addKeyPlayer,
    updateKeyPlayer,
    removeKeyPlayer,
    setScout,
    setWeather,
    setUseMatchContext,
    setMatchState,
    setSlotRoleOverride,
    setInstructionOverride,
    clearInstructionOverrides,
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
  const [editingInstruction, setEditingInstruction] =
    useState<InstructionKey | null>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setInspectedSlotId(null);
        setEditingInstruction(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const recommendation = useMemo(() => {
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

  if (!activeSetup || !recommendation) {
    return (
      <Card className="mx-auto mt-6 max-w-xl p-6 text-center">
        <Users
          className="mx-auto mb-3 h-8 w-8 text-[#B8FF00]"
          aria-hidden="true"
        />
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

  async function handleRemoveKeyPlayer(playerId: string) {
    if (editingPlayerId === playerId) {
      resetPlayerForm();
    }
    await removeKeyPlayer(playerId);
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

  function toggleFinalThirdOption(option: FmmFinalThird) {
    const current = recommendation?.instructions.finalThird ?? [];
    let next: FmmFinalThird[];
    if (current.includes(option)) {
      if (current.length <= 1) return;
      next = current.filter((item) => item !== option);
    } else {
      if (current.length >= 3) return;
      next = [...current, option];
    }
    void setInstructionOverride("finalThird", next);
  }

  const inspectedSlot = inspectedSlotId
    ? (recommendation.assignments.find(
        (a) => a.slot.slotId === inspectedSlotId,
      ) ?? null)
    : null;
  const inspectedGuide = inspectedSlot
    ? t.roleGuides[inspectedSlot.recommendedRole]
    : null;
  const inspectedCompatibleRoles = inspectedSlot
    ? getRolesForPosition(inspectedSlot.slot.position)
    : [];
  const inspectedPartnerRoles = inspectedSlot
    ? new Set(
        recommendation.assignments
          .filter((a) => a.slot.slotId !== inspectedSlot.slot.slotId)
          .flatMap(
            (a) => getFmmRoleById(a.recommendedRole)?.complementaryRoles ?? [],
          ),
      )
    : new Set<string>();

  const overriddenSet = new Set(recommendation.overriddenInstructionKeys);
  const hasAnyInstructionOverride =
    Object.keys(activeSetup.instructionOverrides ?? {}).length > 0;

  return (
    <div className="space-y-5">
      {/* 1. Preferred Football Style Selector (Dashboard-first) */}
      <Card>
        <SectionTitle
          action={
            <span className="text-[11px] font-medium text-[#9CA396]">
              {t.app.scopeNote}
            </span>
          }
        >
          {t.assistant.styleTitle}
        </SectionTitle>
        <p className="mb-3 text-xs text-[#9CA396]">{t.assistant.styleHint}</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TACTICAL_STYLES.map((styleId) => {
            const active = (activeSetup.tacticalStyle ?? "auto") === styleId;
            const meta = t.tacticalStyles[styleId];
            return (
              <button
                key={styleId}
                type="button"
                aria-pressed={active}
                onClick={() => void setTacticalStyle(styleId)}
                className={`min-h-14 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? "border-[#B8FF00] bg-[#B8FF00]/10 text-[#F4F5F0]"
                    : "border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/45"
                }`}
              >
                <div
                  className={`text-sm font-bold ${
                    active ? "text-[#B8FF00]" : "text-[#F4F5F0]"
                  }`}
                >
                  {meta.name}
                </div>
                <div className="mt-0.5 text-[11px] text-[#9CA396]">
                  {meta.dna}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 2. Formation & Key Players */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <SectionTitle
            action={
              <span className="font-display text-lg font-bold text-[#B8FF00]">
                {recommendation.selectedFitScore === null
                  ? t.assistant.noFitYet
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
                  aria-pressed={selected}
                  onClick={() => void handleSelectFormation(f.id)}
                  className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors sm:min-h-10 ${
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
                className="inline-flex min-h-11 items-center gap-1 rounded-lg bg-[#B8FF00] px-3 py-1 text-[11px] font-bold text-[#0A0B08] sm:min-h-9"
              >
                {t.assistant.switchFormation}{" "}
                {recommendation.recommendedFormation.name}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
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
                    className={`min-h-11 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors sm:min-h-9 ${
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
                  className="min-h-11 px-3 py-1.5 text-xs sm:min-h-10"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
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
                      aria-pressed={kpPos === pos}
                      onClick={() => {
                        setKpPos(pos);
                        setKpRole("");
                      }}
                      className={`min-h-11 min-w-11 rounded-lg px-2.5 py-1 text-xs font-bold sm:min-h-9 sm:min-w-0 ${
                        kpPos === pos
                          ? "bg-[#B8FF00] text-[#0A0B08]"
                          : "border border-[#262A1E] bg-[#141610] text-[#9CA396] hover:text-[#F4F5F0]"
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="kp-preferred-role"
                  className="mb-1.5 block text-xs text-[#9CA396]"
                >
                  {t.assistant.preferredRoleLabel}
                </label>
                <select
                  id="kp-preferred-role"
                  value={kpRole}
                  onChange={(e) => setKpRole(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#262A1E] bg-[#141610] py-2 pl-3 text-sm text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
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
                        aria-pressed={selected}
                        onClick={() => toggleTrait(trait)}
                        className={`min-h-11 rounded-lg px-3 py-1 text-xs font-medium sm:min-h-9 ${
                          selected
                            ? "bg-[#B8FF00] text-[#0A0B08]"
                            : "border border-[#262A1E] bg-[#141610] text-[#9CA396] hover:text-[#F4F5F0]"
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
              className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#2B3022] bg-[#0A0B08] py-5 text-xs font-semibold text-[#9CA396] hover:border-[#B8FF00]/60 hover:text-[#B8FF00]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t.assistant.addKeyPlayer}
            </button>
          ) : (
            <div className="grid min-w-0 gap-2 sm:grid-cols-2">
              {activeSetup.keyPlayers.map((kp) => (
                <div
                  key={kp.id}
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-[#262A1E] bg-[#1C1F16] px-2.5 py-2.5 sm:px-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                      <PositionBadge position={kp.position} active />
                      <span className="min-w-0 truncate text-xs font-semibold text-[#F4F5F0] sm:text-sm">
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
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#B8FF00] sm:h-10 sm:w-10"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleRemoveKeyPlayer(kp.id)}
                      aria-label={t.assistant.removeKeyPlayer}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#F87171] sm:h-10 sm:w-10"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* 3. Match-Day Scout & Weather (Optional Nudge) */}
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
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold transition-colors sm:min-h-10 ${
                activeSetup.useMatchContext
                  ? "bg-[#B8FF00] text-[#0A0B08]"
                  : "border border-[#262A1E] bg-[#1C1F16] text-[#9CA396] hover:text-[#F4F5F0]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="mb-2 text-xs font-medium text-[#9CA396]">
                {t.assistant.matchStateLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {MATCH_STATES.map((state) => (
                  <button
                    key={state}
                    type="button"
                    aria-pressed={(activeSetup.matchState ?? "level") === state}
                    onClick={() => void setMatchState(state)}
                    className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                      (activeSetup.matchState ?? "level") === state
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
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
                    aria-pressed={activeSetup.scout.style === style}
                    onClick={() =>
                      void setScout({ ...activeSetup.scout, style })
                    }
                    className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                      activeSetup.scout.style === style
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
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
                    aria-pressed={activeSetup.scout.strength === strength}
                    onClick={() =>
                      void setScout({ ...activeSetup.scout, strength })
                    }
                    className={`min-h-11 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                      activeSetup.scout.strength === strength
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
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
                    aria-pressed={activeSetup.weather === w}
                    onClick={() => void setWeather(w)}
                    className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                      activeSetup.weather === w
                        ? "bg-[#B8FF00] text-[#0A0B08]"
                        : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0] hover:border-[#B8FF00]/40"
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

      {/* 4. Pitch Roles + Interactive 13 FMM Team Instructions */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <SectionTitle>
            {t.assistant.pitchTitle} ({recommendation.selectedFormation.name})
          </SectionTitle>

          {/* XI Duty Balance & Synergy Summary */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#262A1E] bg-[#0A0B08] px-3 py-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-2.5 text-[#F4F5F0]">
              <span className="font-semibold text-[#9CA396]">
                {t.assistant.dutyBalanceLabel}:
              </span>
              <span>
                {t.roleStyles.defensive}{" "}
                <strong className="text-[#B8FF00]">
                  {recommendation.dutyBalance.defensive}
                </strong>
              </span>
              <span>
                {t.roleStyles.support}{" "}
                <strong className="text-[#B8FF00]">
                  {recommendation.dutyBalance.support}
                </strong>
              </span>
              <span>
                {t.roleStyles.attacking}{" "}
                <strong className="text-[#B8FF00]">
                  {recommendation.dutyBalance.attacking}
                </strong>
              </span>
              <span>
                {t.roleStyles.playmaker}{" "}
                <strong className="text-[#B8FF00]">
                  {recommendation.dutyBalance.playmaker}
                </strong>
              </span>
            </div>
            <span className="text-[#9CA396]">
              {t.assistant.synergyCountLabel}:{" "}
              <strong className="text-[#B8FF00]">
                {recommendation.synergyPairs.length}
              </strong>
            </span>
          </div>

          <FmmPitch
            assignments={recommendation.assignments}
            synergyPairs={recommendation.synergyPairs}
            t={t}
            selectedSlotId={inspectedSlotId}
            onSelectSlot={(slotId) =>
              setInspectedSlotId((prev) => (prev === slotId ? null : slotId))
            }
          />

          {inspectedSlot && inspectedGuide && (
            <div className="mt-3 space-y-2.5 rounded-xl border border-[#B8FF00]/40 bg-[#1C1F16] p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#B8FF00]">
                  {inspectedSlot.slot.label}: {inspectedGuide.name}
                  {inspectedSlot.isOverridden
                    ? ` (${t.assistant.customTag})`
                    : ""}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectedSlotId(null)}
                  aria-label={t.assistant.closeInspector}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#F4F5F0] sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div>
                <label
                  htmlFor="slot-role-picker"
                  className="mb-1 block text-[11px] font-semibold text-[#9CA396]"
                >
                  {t.assistant.rolePickerLabel} ({inspectedSlot.slot.position})
                </label>
                <select
                  id="slot-role-picker"
                  value={inspectedSlot.recommendedRole}
                  onChange={(e) =>
                    void setSlotRoleOverride(
                      inspectedSlot.slot.slotId,
                      e.target.value,
                    )
                  }
                  className="h-11 w-full rounded-lg border border-[#2B3022] bg-[#0A0B08] py-2 pl-3 text-xs font-semibold text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
                >
                  {inspectedCompatibleRoles.map((r) => {
                    const tags: string[] = [];
                    if (r.id === inspectedSlot.slot.defaultRole) {
                      tags.push(t.assistant.recommendedTag);
                    }
                    if (r.id === inspectedSlot.fallbackRole) {
                      tags.push(t.assistant.fallbackTag);
                    }
                    if (inspectedPartnerRoles.has(r.id)) {
                      tags.push(t.assistant.synergyTag);
                    }
                    return (
                      <option key={r.id} value={r.id}>
                        {t.roleGuides[r.id]?.name ?? r.id}
                        {tags.length > 0 ? ` [${tags.join(" · ")}]` : ""}
                      </option>
                    );
                  })}
                </select>
              </div>

              <p className="text-[#F4F5F0]">
                <strong>{t.rolesPage.whenToUse}:</strong>{" "}
                {inspectedGuide.whenToUse}
              </p>
              <p className="text-[#9CA396]">
                <strong>{t.rolesPage.avoidWhen}:</strong>{" "}
                {inspectedGuide.avoidWhen}
              </p>

              {(inspectedSlot.isOverridden ||
                Boolean(
                  activeSetup.slotRoleOverrides?.[inspectedSlot.slot.slotId],
                )) && (
                <button
                  type="button"
                  onClick={() =>
                    void setSlotRoleOverride(inspectedSlot.slot.slotId, null)
                  }
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#2B3022] bg-[#141610] px-3 py-1 text-[11px] font-semibold text-[#F4F5F0] hover:border-[#B8FF00]/50 hover:text-[#B8FF00] sm:min-h-9"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  {t.assistant.resetRoleBtn}
                </button>
              )}
            </div>
          )}
        </Card>

        <div className="min-w-0 space-y-4 lg:col-span-7">
          <Card>
            <SectionTitle
              action={
                hasAnyInstructionOverride ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingInstruction(null);
                      void clearInstructionOverrides();
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#2B3022] bg-[#1C1F16] px-3 py-1 text-[11px] font-semibold text-[#F4F5F0] hover:border-[#B8FF00]/50 hover:text-[#B8FF00] sm:min-h-9"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    {t.assistant.resetOverrides}
                  </button>
                ) : null
              }
            >
              {t.assistant.instructionsTitle}
            </SectionTitle>
            <p className="mb-3 text-xs text-[#9CA396]">
              {t.assistant.instructionsHint}
            </p>

            <div className="space-y-4">
              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.shapeGroup}
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(132px,1fr))] gap-2">
                  {(
                    ["mentality", "width", "tempo", "creativeFreedom"] as const
                  ).map((key) => (
                    <InstructionCell
                      key={key}
                      label={t.instructions[key]}
                      value={
                        t.instructionValues[recommendation.instructions[key]]
                      }
                      active={editingInstruction === key}
                      overridden={overriddenSet.has(key)}
                      customTag={t.assistant.overriddenTag}
                      onClick={() =>
                        setEditingInstruction((prev) =>
                          prev === key ? null : key,
                        )
                      }
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.defenceGroup}
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(132px,1fr))] gap-2">
                  {(
                    [
                      "defensiveLine",
                      "closingDown",
                      "tackling",
                      "offsideTrap",
                      "timeWasting",
                    ] as const
                  ).map((key) => (
                    <InstructionCell
                      key={key}
                      label={t.instructions[key]}
                      value={
                        t.instructionValues[recommendation.instructions[key]]
                      }
                      active={editingInstruction === key}
                      overridden={overriddenSet.has(key)}
                      customTag={t.assistant.overriddenTag}
                      onClick={() =>
                        setEditingInstruction((prev) =>
                          prev === key ? null : key,
                        )
                      }
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-[#9CA396]">
                  {t.assistant.attackGroup} &amp; {t.assistant.gkGroup}
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(132px,1fr))] gap-2">
                  {(
                    ["passingStyle", "passingFocus", "gkDistribution"] as const
                  ).map((key) => (
                    <InstructionCell
                      key={key}
                      label={t.instructions[key]}
                      value={
                        t.instructionValues[recommendation.instructions[key]]
                      }
                      active={editingInstruction === key}
                      overridden={overriddenSet.has(key)}
                      customTag={t.assistant.overriddenTag}
                      onClick={() =>
                        setEditingInstruction((prev) =>
                          prev === key ? null : key,
                        )
                      }
                    />
                  ))}
                  <InstructionCell
                    label={t.instructions.finalThird}
                    value={recommendation.instructions.finalThird
                      .map((f) => t.instructionValues[f] ?? f)
                      .join(", ")}
                    active={editingInstruction === "finalThird"}
                    overridden={overriddenSet.has("finalThird")}
                    customTag={t.assistant.overriddenTag}
                    onClick={() =>
                      setEditingInstruction((prev) =>
                        prev === "finalThird" ? null : "finalThird",
                      )
                    }
                  />
                </div>
              </div>

              {editingInstruction && (
                <div className="rounded-xl border border-[#B8FF00]/40 bg-[#0A0B08] p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#B8FF00]">
                      {t.instructions[editingInstruction]}
                      {editingInstruction === "finalThird"
                        ? ` (${t.assistant.finalThirdHint})`
                        : ""}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {activeSetup.instructionOverrides?.[
                        editingInstruction
                      ] !== undefined && (
                        <button
                          type="button"
                          onClick={() =>
                            void setInstructionOverride(
                              editingInstruction,
                              null,
                            )
                          }
                          className="min-h-11 rounded-md border border-[#2B3022] px-2.5 py-1 text-[11px] font-medium text-[#9CA396] hover:text-[#F4F5F0] sm:min-h-9"
                        >
                          {t.assistant.resetRoleBtn}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingInstruction(null)}
                        aria-label={t.assistant.closeEditor}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#1C1F16] hover:text-[#F4F5F0] sm:h-9 sm:w-9"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {editingInstruction === "finalThird"
                      ? FINAL_THIRD_OPTIONS.map((opt) => {
                          const selected =
                            recommendation.instructions.finalThird.includes(
                              opt,
                            );
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleFinalThirdOption(opt)}
                              className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                                selected
                                  ? "bg-[#B8FF00] text-[#0A0B08]"
                                  : "border border-[#262A1E] bg-[#141610] text-[#F4F5F0] hover:border-[#B8FF00]/40"
                              }`}
                            >
                              {t.instructionValues[opt] ?? opt}
                            </button>
                          );
                        })
                      : SCALAR_OPTIONS[editingInstruction].map((opt) => {
                          const currentVal =
                            recommendation.instructions[editingInstruction];
                          const selected = currentVal === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => {
                                void setInstructionOverride(
                                  editingInstruction,
                                  opt as FmmTeamInstructions[typeof editingInstruction],
                                );
                              }}
                              className={`min-h-11 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-9 ${
                                selected
                                  ? "bg-[#B8FF00] text-[#0A0B08]"
                                  : "border border-[#262A1E] bg-[#141610] text-[#F4F5F0] hover:border-[#B8FF00]/40"
                              }`}
                            >
                              {t.instructionValues[opt] ?? opt}
                            </button>
                          );
                        })}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {recommendation.warningKeys.length > 0 && (
            <Card className="border-[#EAB308]/40 bg-[#EAB308]/10">
              <SectionTitle
                action={
                  <AlertTriangle
                    className="h-4 w-4 text-[#FACC15]"
                    aria-hidden="true"
                  />
                }
              >
                {t.assistant.warningsTitle}
              </SectionTitle>
              <ul className="space-y-1.5 text-xs text-[#FACC15]">
                {recommendation.warningKeys.map((key) => (
                  <li key={key} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]"
                    />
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
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8FF00]"
                    />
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

function InstructionCell({
  label,
  value,
  active,
  overridden,
  customTag,
  onClick,
}: {
  label: string;
  value: string;
  active: boolean;
  overridden: boolean;
  customTag: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={active}
      onClick={onClick}
      className={`min-h-14 rounded-xl border p-2.5 text-left transition-colors ${
        active
          ? "border-[#B8FF00] bg-[#B8FF00]/10"
          : overridden
            ? "border-[#EAB308]/50 bg-[#1C1F16] hover:border-[#EAB308]"
            : "border-[#262A1E] bg-[#1C1F16] hover:border-[#B8FF00]/45"
      }`}
    >
      <div className="text-[11px] leading-tight text-[#9CA396]">{label}</div>
      <div className="mt-1 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-bold text-[#B8FF00]">{value}</span>
        {overridden && (
          <span className="rounded bg-[#EAB308]/20 px-1 py-0.5 text-[9px] font-bold text-[#FACC15]">
            {customTag}
          </span>
        )}
      </div>
    </button>
  );
}
