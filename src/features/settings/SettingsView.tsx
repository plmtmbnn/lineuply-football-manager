import { Download, Globe, Plus, RotateCcw, Trash2, Upload } from "lucide-react";
import { type ChangeEvent, useRef, useState } from "react";
import {
  Card,
  PrimaryButton,
  SecondaryButton,
  SectionTitle,
} from "../../components/ui/primitives";
import { getTranslations } from "../../i18n/translations";
import { useAppStore } from "../../store/useAppStore";

export function SettingsView() {
  const {
    language,
    setLanguage,
    setups,
    activeSetupId,
    selectSetup,
    createSetup,
    deleteSetup,
    exportActiveSetupJson,
    importSetupJson,
    restoreDemoSetup,
    resetAllData,
  } = useAppStore();
  const t = getTranslations(language);

  const [newName, setNewName] = useState("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  async function handleCreate() {
    if (!newName.trim()) return;
    await createSetup(newName);
    setNewName("");
  }

  function handleExport() {
    const json = exportActiveSetupJson();
    if (!json) return;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lineuply-fmm-setup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = await importSetupJson(text);
    setStatusMessage({
      type: ok ? "ok" : "err",
      text: ok ? t.settings.importSuccess : t.settings.importError,
    });
    e.target.value = "";
  }

  async function handleResetAll() {
    if (!window.confirm(t.settings.resetConfirm)) return;
    await resetAllData();
  }

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle action={<Globe className="h-4 w-4 text-[#B8FF00]" />}>
          {t.settings.languageLabel}
        </SectionTitle>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void setLanguage("en")}
            className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold ${
              language === "en"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
            }`}
          >
            English (EN)
          </button>
          <button
            type="button"
            onClick={() => void setLanguage("id")}
            className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold ${
              language === "id"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
            }`}
          >
            Bahasa Indonesia (ID)
          </button>
        </div>
      </Card>

      <Card>
        <SectionTitle>{t.settings.savedSetups}</SectionTitle>
        <div className="space-y-2">
          {setups.map((s) => {
            const isActive = s.id === activeSetupId;
            return (
              <div
                key={s.id}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
                  isActive
                    ? "border-[#B8FF00] bg-[#B8FF00]/10"
                    : "border-[#262A1E] bg-[#1C1F16]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => void selectSetup(s.id)}
                  className="flex-1 text-left"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5F0]">
                    <span>{s.name}</span>
                    {s.isDemo && (
                      <span className="rounded-md bg-[#B8FF00] px-1.5 py-0.5 text-[10px] font-bold text-[#0A0B08]">
                        {t.app.demoBadge}
                      </span>
                    )}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => void deleteSetup(s.id)}
                  aria-label="Delete setup"
                  className="rounded-lg p-1.5 text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#F87171]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#262A1E] pt-4">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={t.settings.setupNamePlaceholder}
            className="min-w-[200px] flex-1 rounded-xl border border-[#262A1E] bg-[#0A0B08] px-3 py-2 text-sm text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
          />
          <PrimaryButton onClick={() => void handleCreate()}>
            <Plus className="h-4 w-4" />
            {t.settings.createSetup}
          </PrimaryButton>
        </div>
      </Card>

      <Card>
        <SectionTitle>JSON &amp; Data</SectionTitle>
        {statusMessage && (
          <div
            className={`mb-3 rounded-xl border px-3 py-2 text-xs ${
              statusMessage.type === "ok"
                ? "border-[#B8FF00]/40 bg-[#B8FF00]/10 text-[#B8FF00]"
                : "border-[#EF4444]/40 bg-[#EF4444]/10 text-[#F87171]"
            }`}
          >
            {statusMessage.text}
          </div>
        )}
        <div className="flex flex-wrap gap-2.5">
          <SecondaryButton onClick={handleExport} disabled={!activeSetupId}>
            <Download className="h-4 w-4" />
            {t.settings.exportJson}
          </SecondaryButton>

          <SecondaryButton onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4" />
            {t.settings.importJson}
          </SecondaryButton>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={(e) => void handleImport(e)}
            className="hidden"
          />

          <SecondaryButton onClick={() => void restoreDemoSetup()}>
            <RotateCcw className="h-4 w-4" />
            {t.settings.restoreDemo}
          </SecondaryButton>

          <SecondaryButton
            onClick={() => void handleResetAll()}
            className="border-[#EF4444]/40 text-[#F87171] hover:border-[#EF4444] hover:text-[#F87171]"
          >
            <Trash2 className="h-4 w-4" />
            {t.settings.resetAll}
          </SecondaryButton>
        </div>
      </Card>

      <Card>
        <SectionTitle>{t.settings.aboutTitle}</SectionTitle>
        <p className="text-xs leading-relaxed text-[#9CA396]">
          {t.settings.aboutDesc}
        </p>
      </Card>
    </div>
  );
}
