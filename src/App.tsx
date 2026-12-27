import { BookOpen, ClipboardList, Compass, Copy, Settings } from "lucide-react";
import { useEffect } from "react";
import { AssistantView } from "./features/assistant/AssistantView";
import { RoleGuideView } from "./features/roles/RoleGuideView";
import { SettingsView } from "./features/settings/SettingsView";
import { SummaryView } from "./features/summary/SummaryView";
import { getTranslations } from "./i18n/translations";
import { type ActiveTab, useAppStore } from "./store/useAppStore";

export function App() {
  const {
    isLoading,
    error,
    activeTab,
    language,
    setups,
    activeSetupId,
    initApp,
    setActiveTab,
    setLanguage,
    selectSetup,
    duplicateSetup,
    clearError,
  } = useAppStore();

  useEffect(() => {
    void initApp();
  }, [initApp]);

  const t = getTranslations(language);
  const activeSetup = setups.find((s) => s.id === activeSetupId);

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: typeof Compass;
  }> = [
    {
      id: "assistant",
      label: t.nav.assistant,
      shortLabel: t.navShort.assistant,
      icon: Compass,
    },
    {
      id: "roles",
      label: t.nav.roles,
      shortLabel: t.navShort.roles,
      icon: BookOpen,
    },
    {
      id: "summary",
      label: t.nav.summary,
      shortLabel: t.navShort.summary,
      icon: ClipboardList,
    },
    {
      id: "settings",
      label: t.nav.settings,
      shortLabel: t.navShort.settings,
      icon: Settings,
    },
  ];

  const pageTitle =
    activeTab === "assistant"
      ? t.assistant.title
      : activeTab === "roles"
        ? t.rolesPage.title
        : activeTab === "summary"
          ? t.summaryPage.title
          : t.settings.title;

  return (
    <div className="top-ambient-glow min-h-dvh bg-[#0A0B08] text-[#F4F5F0]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 pt-4 pb-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center">
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#F4F5F0]">
              LINEUP
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#B8FF00]">
              LY
            </span>
          </div>
          {setups.length > 0 && activeSetup && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <label htmlFor="header-setup-select" className="sr-only">
                {t.app.switchSetup}
              </label>
              <select
                id="header-setup-select"
                value={activeSetup.id}
                onChange={(e) => void selectSetup(e.target.value)}
                className="min-h-10 max-w-[240px] truncate rounded-lg border border-[#262A1E] bg-[#141610] py-2 pl-3 text-xs font-medium text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
              >
                {setups.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                    {s.isDemo ? ` (${t.app.demoBadge})` : ""}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => void duplicateSetup(activeSetup.id)}
                aria-label={t.app.duplicateSetup}
                title={t.app.duplicateSetup}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#262A1E] bg-[#141610] text-[#9CA396] transition-colors hover:border-[#B8FF00]/50 hover:text-[#B8FF00]"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-xl border border-[#262A1E] bg-[#141610] p-1 md:flex"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#B8FF00] text-[#0A0B08]"
                    : "text-[#9CA396] hover:text-[#F4F5F0]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-0.5 rounded-lg border border-[#262A1E] bg-[#141610] p-0.5 text-[11px] font-bold">
          <button
            type="button"
            aria-pressed={language === "en"}
            onClick={() => void setLanguage("en")}
            className={`min-h-11 min-w-11 rounded-md px-2.5 py-1 transition-colors sm:min-h-8 sm:min-w-9 ${
              language === "en"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "text-[#9CA396] hover:text-[#F4F5F0]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            aria-pressed={language === "id"}
            onClick={() => void setLanguage("id")}
            className={`min-h-11 min-w-11 rounded-md px-2.5 py-1 transition-colors sm:min-h-8 sm:min-w-9 ${
              language === "id"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "text-[#9CA396] hover:text-[#F4F5F0]"
            }`}
          >
            ID
          </button>
        </div>

        {setups.length > 0 && activeSetup && (
          <div className="flex w-full items-center gap-2 sm:hidden">
            <label htmlFor="mobile-setup-select" className="sr-only">
              {t.app.switchSetup}
            </label>
            <select
              id="mobile-setup-select"
              value={activeSetup.id}
              onChange={(e) => void selectSetup(e.target.value)}
              className="h-11 min-w-0 flex-1 rounded-lg border border-[#262A1E] bg-[#141610] py-2 pl-3 text-xs font-medium text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
            >
              {setups.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.isDemo ? ` (${t.app.demoBadge})` : ""}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => void duplicateSetup(activeSetup.id)}
              aria-label={t.app.duplicateSetup}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#262A1E] bg-[#141610] text-[#9CA396] hover:border-[#B8FF00]/50 hover:text-[#B8FF00]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-2 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:px-6 md:pb-12">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-[clamp(1.75rem,7.5vw,3rem)] leading-none font-extrabold tracking-tight text-[#F4F5F0] uppercase">
            {pageTitle}
          </h1>
          <span className="text-xs text-[#9CA396]">{t.app.tagline}</span>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-2.5 text-xs text-[#F87171]">
            <span>{error}</span>
            <button
              type="button"
              onClick={clearError}
              className="min-h-11 shrink-0 px-2 underline sm:min-h-0"
            >
              {t.app.dismiss}
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="rounded-2xl border border-[#262A1E] bg-[#141610] p-8 text-center text-sm text-[#9CA396]">
            {t.app.loading}
          </div>
        ) : (
          <>
            {activeTab === "assistant" && (
              <AssistantView key={activeSetupId ?? "none"} />
            )}
            {activeTab === "roles" && <RoleGuideView />}
            {activeTab === "summary" && <SummaryView />}
            {activeTab === "settings" && <SettingsView />}
          </>
        )}
      </main>

      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex w-[calc(100%-1.5rem)] max-w-[360px] -translate-x-1/2 items-stretch gap-1 rounded-2xl border border-[#2B3022] bg-[#141610]/95 p-1.5 shadow-2xl md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-12 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors ${
                active
                  ? "bg-[#B8FF00] text-[#0A0B08]"
                  : "text-[#9CA396] hover:text-[#F4F5F0]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="max-w-full truncate text-[10px] leading-none font-bold">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
export default App;
