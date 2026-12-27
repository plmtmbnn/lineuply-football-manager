import {
  Check,
  Copy,
  Download,
  Globe,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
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
    renameSetup,
    duplicateSetup,
    deleteSetup,
    exportActiveSetupJson,
    importSetupJson,
    restoreDemoSetup,
    resetAllData,
  } = useAppStore();
  const t = getTranslations(language);

  const [newName, setNewName] = useState("");
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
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

  async function handleRenameSave(setupId: string) {
    if (!renameValue.trim()) return;
    await renameSetup(setupId, renameValue);
    setRenamingId(null);
    setRenameValue("");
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
        <SectionTitle
          action={
            <Globe className="h-4 w-4 text-[#B8FF00]" aria-hidden="true" />
          }
        >
          {t.settings.languageLabel}
        </SectionTitle>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={language === "en"}
            onClick={() => void setLanguage("en")}
            className={`min-h-11 rounded-lg px-4 py-2 text-xs font-bold sm:min-h-10 ${
              language === "en"
                ? "bg-[#B8FF00] text-[#0A0B08]"
                : "border border-[#262A1E] bg-[#1C1F16] text-[#F4F5F0]"
            }`}
          >
            English (EN)
          </button>
          <button
            type="button"
            aria-pressed={language === "id"}
            onClick={() => void setLanguage("id")}
            className={`min-h-11 rounded-lg px-4 py-2 text-xs font-bold sm:min-h-10 ${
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
            const isRenaming = renamingId === s.id;
            return (
              <div
                key={s.id}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
                  isActive
                    ? "border-[#B8FF00] bg-[#B8FF00]/10"
                    : "border-[#262A1E] bg-[#1C1F16]"
                }`}
              >
                {isRenaming ? (
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <label htmlFor={`rename-${s.id}`} className="sr-only">
                      {t.settings.renameSetup}
                    </label>
                    <input
                      id={`rename-${s.id}`}
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") void handleRenameSave(s.id);
                        if (e.key === "Escape") setRenamingId(null);
                      }}
                      className="min-h-10 min-w-0 flex-1 rounded-lg border border-[#B8FF00]/50 bg-[#0A0B08] px-3 text-sm text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => void handleRenameSave(s.id)}
                      aria-label={t.settings.saveName}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#B8FF00] text-[#0A0B08]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRenamingId(null)}
                      aria-label={t.assistant.cancel}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#2B3022] bg-[#141610] text-[#9CA396]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => void selectSetup(s.id)}
                      className="min-h-11 min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#F4F5F0]">
                        <span className="truncate">{s.name}</span>
                        <span className="rounded-md bg-[#0A0B08] px-1.5 py-0.5 text-[10px] font-medium text-[#9CA396]">
                          {t.tacticalStyles[s.tacticalStyle ?? "auto"].name}
                        </span>
                        {s.isDemo && (
                          <span className="rounded-md bg-[#B8FF00] px-1.5 py-0.5 text-[10px] font-bold text-[#0A0B08]">
                            {t.app.demoBadge}
                          </span>
                        )}
                      </div>
                    </button>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(s.id);
                          setRenameValue(s.name);
                        }}
                        aria-label={t.settings.renameSetup}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#B8FF00] sm:h-10 sm:w-10"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void duplicateSetup(s.id)}
                        aria-label={t.settings.duplicateSetup}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#B8FF00] sm:h-10 sm:w-10"
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteSetup(s.id)}
                        aria-label={t.settings.deleteSetup}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#9CA396] hover:bg-[#0A0B08] hover:text-[#F87171] sm:h-10 sm:w-10"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#262A1E] pt-4">
          <label htmlFor="new-setup-name" className="sr-only">
            {t.settings.setupNamePlaceholder}
          </label>
          <input
            id="new-setup-name"
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void handleCreate();
            }}
            placeholder={t.settings.setupNamePlaceholder}
            className="min-h-11 w-full min-w-0 rounded-lg border border-[#262A1E] bg-[#0A0B08] px-3 py-2 text-sm text-[#F4F5F0] focus:border-[#B8FF00] focus:outline-none sm:w-auto sm:min-w-[200px] sm:flex-1"
          />
          <PrimaryButton onClick={() => void handleCreate()}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t.settings.createSetup}
          </PrimaryButton>
        </div>
      </Card>

      <Card>
        <SectionTitle>{t.settings.dataTitle}</SectionTitle>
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
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.settings.exportJson}
          </SecondaryButton>

          <SecondaryButton onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4" aria-hidden="true" />
            {t.settings.importJson}
          </SecondaryButton>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            aria-label={t.settings.importJson}
            onChange={(e) => void handleImport(e)}
            className="hidden"
          />

          <SecondaryButton onClick={() => void restoreDemoSetup()}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.settings.restoreDemo}
          </SecondaryButton>

          <SecondaryButton
            onClick={() => void handleResetAll()}
            className="border-[#EF4444]/40 text-[#F87171] hover:border-[#EF4444] hover:text-[#F87171]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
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
