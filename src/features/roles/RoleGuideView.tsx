import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Card, PositionBadge } from "../../components/ui/primitives";
import { FMM_ROLES } from "../../engine/fmm-roles";
import { getPositionGroup, type PositionGroup } from "../../engine/positions";
import { getTranslations } from "../../i18n/translations";
import { useAppStore } from "../../store/useAppStore";

type FilterGroup = "all" | PositionGroup;

export function RoleGuideView() {
  const { language } = useAppStore();
  const t = getTranslations(language);

  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<FilterGroup>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FMM_ROLES.filter((role) => {
      if (
        group !== "all" &&
        !role.compatiblePositions.some((p) => getPositionGroup(p) === group)
      ) {
        return false;
      }
      if (!q) return true;
      const guide = t.roleGuides[role.id];
      const text =
        `${guide?.name ?? role.id} ${guide?.whenToUse ?? ""} ${role.compatiblePositions.join(" ")}`.toLowerCase();
      return text.includes(q);
    });
  }, [query, group, t]);

  const tabs: Array<{ id: FilterGroup; label: string }> = [
    { id: "all", label: t.rolesPage.filterAll },
    { id: "gk", label: "GK" },
    { id: "def", label: "DEF" },
    { id: "mid", label: "MID" },
    { id: "att", label: "ATT" },
  ];

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#9CA396]">{t.rolesPage.subtitle}</p>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA396]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Full-Back, Advanced Playmaker..."
            className="w-full rounded-full border border-[#262A1E] bg-[#141610] py-2.5 pr-4 pl-10 text-sm text-[#F4F5F0] placeholder:text-[#9CA396] focus:border-[#B8FF00] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroup(tab.id)}
              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-bold ${
                group === tab.id
                  ? "bg-[#B8FF00] text-[#0A0B08]"
                  : "border border-[#262A1E] bg-[#141610] text-[#9CA396]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((role) => {
          const guide = t.roleGuides[role.id];
          return (
            <Card key={role.id} className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#F4F5F0]">
                  {guide?.name ?? role.id}
                </h3>
                <div className="flex flex-wrap gap-1">
                  {role.compatiblePositions.map((p) => (
                    <PositionBadge key={p} position={p} />
                  ))}
                </div>
              </div>
              <div className="text-xs leading-relaxed text-[#F4F5F0]">
                <span className="font-semibold text-[#B8FF00]">
                  {t.rolesPage.whenToUse}:{" "}
                </span>
                {guide?.whenToUse}
              </div>
              <div className="text-xs leading-relaxed text-[#9CA396]">
                <span className="font-semibold text-[#F87171]">
                  {t.rolesPage.avoidWhen}:{" "}
                </span>
                {guide?.avoidWhen}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
