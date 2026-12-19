import { BookOpen, ClipboardList, Compass, Settings } from "lucide-react";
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
    icon: typeof Compass;
  }> = [
    { id: "assistant", label: t.nav.assistant, icon: Compass },
    { id: "roles", label: t.nav.roles, icon: BookOpen },
    { id: "summary", label: t.nav.summary, icon: ClipboardList },
    { id: "settings", label: t.nav.settings, icon: Settings },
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
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#F4F5F0]">
              LINEUP
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#B8FF00]">
              LY
            </span>
          </div>
          {activeSetup && (
            <div className="hidden items-center gap-2 rounded-full border border-[#262A1E] bg-[#141610] px-3 py-1 text-xs sm:inline-flex">
              <span className="font-medium text-[#F4F5F0]">
                {activeSetup.name}
              </span>
              {activeSetup.isDemo && (
                <span className="rounded-full bg-[#B8FF00] px-1.5 py-0.5 text-[9px] font-bold text-[#0A0B08]">
                  {t.app.demoBadge}
                </span>
              )}
            </div>
          )}
        </div>

        <nav className="hidden items-center gap-1.5 rounded-full border border-[#262A1E] bg-[#141610] p-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#B8FF00] text-[#0A0B08]"
                    : "text-[#9CA396] hover:text-[#F4F5F0]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center rounded-full border border-[#262A1E] bg-[#141610] p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => void setLanguage("en")}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              language === "en"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "text-[#9CA396] hover:text-[#F4F5F0]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => void setLanguage("id")}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              language === "id"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "text-[#9CA396] hover:text-[#F4F5F0]"
            }`}
          >
            ID
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-2 pb-28 sm:px-6 md:pb-12">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-4xl leading-none font-extrabold tracking-tight text-[#F4F5F0] uppercase sm:text-5xl">
            {pageTitle}
          </h1>
          <span className="text-xs text-[#9CA396]">{t.app.tagline}</span>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/10 px-4 py-2.5 text-xs text-[#F87171]">
            <span>{error}</span>
            <button type="button" onClick={clearError} className="underline">
              Dismiss
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="rounded-2xl border border-[#262A1E] bg-[#141610] p-8 text-center text-sm text-[#9CA396]">
            Loading LINEUPLY...
          </div>
        ) : (
          <>
            {activeTab === "assistant" && <AssistantView />}
            {activeTab === "roles" && <RoleGuideView />}
            {activeTab === "summary" && <SummaryView />}
            {activeTab === "settings" && <SettingsView />}
          </>
        )}
      </main>

      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2B3022] bg-[#141610]/95 p-1.5 shadow-2xl md:hidden"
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
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                active
                  ? "bg-[#B8FF00] text-[#0A0B08]"
                  : "text-[#9CA396] hover:text-[#F4F5F0]"
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
export default App;
