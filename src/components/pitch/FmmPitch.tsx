import type { FmmSlotAssignment } from "../../engine/fmm-tactics";
import type { TranslationDictionary } from "../../i18n/translations";

interface FmmPitchProps {
  assignments: readonly FmmSlotAssignment[];
  t: TranslationDictionary;
  selectedSlotId?: string | null;
  onSelectSlot?: (slotId: string) => void;
}

export function FmmPitch({
  assignments,
  t,
  selectedSlotId = null,
  onSelectSlot,
}: FmmPitchProps) {
  return (
    <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#2B4C2E] bg-[#111F12] select-none">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(184,255,0,0.06) 0px, rgba(184,255,0,0.06) 36px, transparent 36px, transparent 72px)",
        }}
      />

      <svg
        viewBox="0 0 300 400"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect
          x="12"
          y="12"
          width="276"
          height="376"
          rx="6"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <line
          x1="12"
          y1="200"
          x2="288"
          y2="200"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <circle
          cx="150"
          cy="200"
          r="36"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <circle cx="150" cy="200" r="2.5" fill="#2B4C2E" />
        <rect
          x="78"
          y="12"
          width="144"
          height="54"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <rect
          x="112"
          y="12"
          width="76"
          height="20"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <rect
          x="78"
          y="334"
          width="144"
          height="54"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
        <rect
          x="112"
          y="368"
          width="76"
          height="20"
          fill="none"
          stroke="#2B4C2E"
          strokeWidth="1.5"
        />
      </svg>

      {assignments.map(({ slot, keyPlayer, recommendedRole, fitLevel }) => {
        const isSelected = selectedSlotId === slot.slotId;
        const guide = t.roleGuides[recommendedRole];
        const shortRole = (guide?.name ?? recommendedRole).split(" (")[0];
        const displayLabel = keyPlayer?.name.trim()
          ? keyPlayer.name.split(" ").slice(-1)[0]
          : slot.label;

        const circleClass =
          fitLevel === "natural"
            ? "border-[#B8FF00] bg-[#B8FF00] text-[#0A0B08]"
            : fitLevel === "adjacent"
              ? "border-[#EAB308] bg-[#EAB308]/20 text-[#FACC15]"
              : fitLevel === "out-of-position"
                ? "border-[#EF4444] bg-[#EF4444]/20 text-[#F87171]"
                : "border-[#4D5A3E] bg-[#0A0B08] text-[#F4F5F0]";

        return (
          <button
            key={slot.slotId}
            type="button"
            onClick={() => onSelectSlot?.(slot.slotId)}
            style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
            className="group absolute min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <div
              className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full border-2 text-[10px] font-extrabold transition-transform group-hover:scale-105 sm:h-10 sm:w-10 ${circleClass} ${
                isSelected
                  ? "ring-2 ring-[#F4F5F0] ring-offset-2 ring-offset-[#111F12]"
                  : ""
              }`}
            >
              {slot.label}
            </div>
            <div className="mt-1 max-w-[88px] truncate rounded-md bg-[#0A0B08]/90 px-1.5 py-0.5 text-[11px] font-semibold text-[#F4F5F0]">
              {displayLabel}
            </div>
            <div className="mx-auto mt-0.5 max-w-[92px] truncate text-[9px] font-medium text-[#B8FF00]">
              {shortRole}
            </div>
          </button>
        );
      })}
    </div>
  );
}
