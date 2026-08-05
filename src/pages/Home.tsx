import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Link } from "react-router-dom";
import {
  Download,
  RotateCcw,
  Building2,
  ZoomIn,
  ZoomOut,
  Save,
  Upload,
  Share2,
  Languages,
  FileText,
  Users,
} from "lucide-react";
import { EditorPanel } from "@/components/EditorPanel";
import { Poster, POSTER_HEIGHT, POSTER_WIDTH } from "@/components/Poster";
import { defaultData, type ProjectData } from "@/types";
import { useI18n, useT, localeOptions, type Locale } from "@/i18n";

const STORAGE_KEY = "elevator_poster_data_v1";

function loadFromStorage(): ProjectData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ProjectData;
  } catch {
    return null;
  }
}

function isProjectData(v: unknown): v is ProjectData {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.projectName === "string" &&
    typeof o.units === "string" &&
    Array.isArray(o.features) &&
    Array.isArray(o.subImages)
  );
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, base64] = dataUrl.split(",");
  const mime = /data:(.*);base64/.exec(meta)?.[1] ?? "image/png";
  const bin = atob(base64);
  const len = bin.length;
  const buf = new Uint8Array(len);
  for (let i = 0; i < len; i++) buf[i] = bin.charCodeAt(i);
  return new Blob([buf], { type: mime });
}

export default function Home() {
  const [data, setData] = useState<ProjectData>(() => {
    return loadFromStorage() ?? defaultData;
  });
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [zoom, setZoom] = useState(0.5);
  const [langOpen, setLangOpen] = useState(false);
  const posterRef = useRef<HTMLDivElement>(null);
  const previewWrapRef = useRef<HTMLDivElement>(null);
  const importInputRef = useRef<HTMLInputElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const t = useT();
  const locale = useI18n((s) => s.locale);
  const setLocale = useI18n((s) => s.setLocale);

  const update = <K extends keyof ProjectData>(key: K, value: ProjectData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }, [data]);

  // Close language menu on outside click / Escape
  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!langMenuRef.current?.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  // Auto-fit zoom
  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el) return;
    const compute = () => {
      const w = el.clientWidth - 64;
      const h = el.clientHeight - 64;
      const ratio = Math.min(w / POSTER_WIDTH, h / POSTER_HEIGHT, 0.8);
      setZoom(Math.max(0.15, Number(ratio.toFixed(3))));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const generatePoster = async (): Promise<string | null> => {
    if (!posterRef.current) return null;
    const bg =
      data.theme === "editorial"
        ? "#F5F1EA"
        : data.theme === "minimal"
          ? "#FFFFFF"
          : "#0B1B2B";
    return toPng(posterRef.current, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: bg,
      width: POSTER_WIDTH,
      height: POSTER_HEIGHT,
    });
  };

  const filenameBase = () =>
    (data.projectName || data.projectNameEn || "elevator-project")
      .replace(/\s+/g, "_")
      .replace(/[^\w\-\u4e00-\u9fa5]/g, "");

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const dataUrl = await generatePoster();
      if (!dataUrl) return;
      const link = document.createElement("a");
      link.download = `${filenameBase()}_poster.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("[export] failed", err);
      alert(t("export_failed"));
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    if (!confirm(t("confirm_reset"))) return;
    setData(defaultData);
  };

  // Save JSON: download the current data as .json (images embedded as dataURL)
  const handleSaveJson = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `${filenameBase()}_data.json`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  const handleImportJson = () => {
    importInputRef.current?.click();
  };

  const onImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!isProjectData(parsed)) throw new Error("invalid shape");
        // Merge with defaults to be tolerant of missing keys
        setData({ ...defaultData, ...parsed });
      } catch (err) {
        console.error("[import] failed", err);
        alert(t("import_failed"));
      }
    };
    reader.onerror = () => alert(t("import_failed"));
    reader.readAsText(file);
  };

  // Share to LinkedIn.
  // Strategy:
  // 1) If Web Share API supports files (mobile), share the PNG directly.
  // 2) Otherwise, download the PNG and open LinkedIn's share window with prefilled text.
  const handleShareLinkedIn = async () => {
    if (isSharing) return;
    setIsSharing(true);
    try {
      const dataUrl = await generatePoster();
      if (!dataUrl) return;
      const blob = dataUrlToBlob(dataUrl);
      const filename = `${filenameBase()}_poster.png`;
      const file = new File([blob], filename, { type: "image/png" });

      const shareText = buildShareText(data, locale);

      const nav = navigator as Navigator & {
        canShare?: (data: { files?: File[] }) => boolean;
        share?: (data: {
          files?: File[];
          title?: string;
          text?: string;
        }) => Promise<void>;
      };

      if (
        typeof nav.canShare === "function" &&
        nav.canShare({ files: [file] }) &&
        typeof nav.share === "function"
      ) {
        try {
          await nav.share({
            files: [file],
            title: data.projectName || "Elevator Project",
            text: shareText,
          });
          return;
        } catch (err) {
          // user cancelled or unsupported: fall through to fallback
          console.debug("[share] web share cancelled/failed", err);
        }
      }

      // Fallback: download image + open LinkedIn share dialog
      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      const shareUrl = window.location.href;
      const linkedinUrl =
        "https://www.linkedin.com/sharing/share-offsite/?url=" +
        encodeURIComponent(shareUrl);
      window.open(linkedinUrl, "_blank", "noopener,noreferrer");
      alert(t("linkedin_hint"));
    } catch (err) {
      console.error("[share] failed", err);
      alert(t("export_failed"));
    } finally {
      setIsSharing(false);
    }
  };

  const scaledSize = useMemo(
    () => ({
      width: POSTER_WIDTH * zoom,
      height: POSTER_HEIGHT * zoom,
    }),
    [zoom],
  );

  return (
    <div className="h-screen flex flex-col bg-[#F2F4F7]">
      {/* Top bar */}
      <header className="h-14 shrink-0 bg-white border-b border-ink-900/8 flex items-center justify-between px-6 gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded bg-ink-900 flex items-center justify-center shrink-0">
            <Building2 size={16} className="text-gold-500" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="text-[13px] font-bold tracking-widest text-ink-900 uppercase font-display truncate">
              Elevator Project Poster
            </div>
            <div className="text-[10px] text-cool-500 tracking-widest truncate">
              {t("brand_title")}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            to="/visits"
            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] rounded-md transition flex items-center gap-1.5 mr-1"
            title="Create a customer factory visit poster"
          >
            <Users size={13} />
            Factory Visit
          </Link>
          {/* Doc Extractor 入口 */}
          <Link
            to="/extractor"
            className="px-3 py-1.5 text-xs font-medium text-cool-500 hover:text-ink-900 border border-ink-900/12 rounded-md transition flex items-center gap-1.5 hover:border-ink-900/25 mr-1"
            title={t("dx_home_link_title")}
          >
            <FileText size={13} />
            {t("dx_home_link")}
          </Link>

          {/* Language switcher */}
          <div ref={langMenuRef} className="relative mr-1">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="px-2.5 py-1.5 text-xs font-medium text-cool-500 hover:text-ink-900 border border-ink-900/12 rounded-md transition flex items-center gap-1.5 hover:border-ink-900/25"
              title={t("language")}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
            >
              <Languages size={13} />
              <span className="text-[13px] leading-none">
                {localeOptions.find((o) => o.value === locale)?.flag}
              </span>
              <span className="hidden sm:inline">
                {localeOptions.find((o) => o.value === locale)?.label}
              </span>
            </button>
            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 top-full mt-1 min-w-[160px] bg-white border border-ink-900/10 rounded-md shadow-lg overflow-hidden z-20"
              >
                {localeOptions.map((opt) => {
                  const active = opt.value === locale;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setLocale(opt.value);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2 transition ${
                        active
                          ? "bg-ink-900/[0.06] text-ink-900 font-semibold"
                          : "text-cool-600 hover:bg-ink-900/[0.04] hover:text-ink-900"
                      }`}
                    >
                      <span className="text-[14px] leading-none">
                        {opt.flag}
                      </span>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleImportJson}
            className="px-3 py-1.5 text-xs font-medium text-cool-500 hover:text-ink-900 border border-ink-900/12 rounded-md transition flex items-center gap-1.5 hover:border-ink-900/25"
            title={t("action_import")}
          >
            <Upload size={13} />
            {t("action_import")}
          </button>
          <button
            type="button"
            onClick={handleSaveJson}
            className="px-3 py-1.5 text-xs font-medium text-cool-500 hover:text-ink-900 border border-ink-900/12 rounded-md transition flex items-center gap-1.5 hover:border-ink-900/25"
            title={t("action_save")}
          >
            <Save size={13} />
            {t("action_save")}
          </button>
          <button
            type="button"
            onClick={handleShareLinkedIn}
            disabled={isSharing}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] rounded-md transition flex items-center gap-1.5 disabled:opacity-60"
            title={t("action_share_linkedin")}
          >
            <Share2 size={13} />
            {t("action_share_linkedin")}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 text-xs font-medium text-cool-500 hover:text-ink-900 border border-transparent hover:border-ink-900/12 rounded-md transition flex items-center gap-1.5"
          >
            <RotateCcw size={13} />
            {t("action_reset")}
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-1.5 text-xs font-semibold text-white bg-ink-900 hover:bg-ink-800 rounded-md transition flex items-center gap-1.5 disabled:opacity-60"
          >
            <Download size={13} />
            {isExporting ? t("action_exporting") : t("action_export")}
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={onImportFile}
          />
        </div>
      </header>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-[440px] shrink-0 bg-[#F6F7F9] border-r border-ink-900/8">
          <EditorPanel data={data} update={update} />
        </aside>

        <main
          ref={previewWrapRef}
          className="flex-1 relative overflow-auto flex items-center justify-center p-8"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(11,27,43,0.08) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-white/90 backdrop-blur border border-ink-900/8 rounded-md p-1 shadow-sm">
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.max(0.1, +(z - 0.1).toFixed(3)))
              }
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-ink-900/5 text-cool-500 hover:text-ink-900"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-[11px] font-mono text-cool-500 min-w-[36px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() =>
                setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(3)))
              }
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-ink-900/5 text-cool-500 hover:text-ink-900"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <div
            style={{
              width: scaledSize.width,
              height: scaledSize.height,
            }}
            className="relative"
          >
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
                width: POSTER_WIDTH,
                height: POSTER_HEIGHT,
              }}
            >
              <Poster ref={posterRef} data={data} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function buildShareText(data: ProjectData, locale: Locale): string {
  const lines: string[] = [];
  const title = data.projectName || data.projectNameEn || "Elevator Project";
  lines.push(title);
  if (data.projectNameEn && data.projectNameEn !== title) {
    lines.push(data.projectNameEn);
  }
  const meta: string[] = [];
  if (data.country) meta.push(data.country);
  if (data.usage) meta.push(data.usage);
  if (data.year) meta.push(data.year);
  if (meta.length) lines.push(meta.join(" · "));

  const specs: string[] = [];
  if (data.units) specs.push(`${data.units} units`);
  if (data.load) specs.push(`${data.load} kg`);
  if (data.speed) specs.push(`${data.speed} m/s`);
  if (data.floors) specs.push(`${data.floors} floors`);
  if (specs.length) lines.push(specs.join(" | "));

  if (data.description) {
    lines.push("");
    lines.push(data.description);
  }
  if (data.features.length) {
    lines.push("");
    lines.push(data.features.map((f) => `#${f.replace(/\s+/g, "")}`).join(" "));
  }
  lines.push("");
  const hashtagByLocale: Record<Locale, string> = {
    zh: "#电梯项目 #工程案例 #ElevatorProject",
    en: "#ElevatorProject #EngineeringCaseStudy",
    fr: "#ProjetAscenseur #ÉtudeDeCas #ElevatorProject",
    es: "#ProyectoAscensor #CasoDeEstudio #ElevatorProject",
    ru: "#ЛифтовыйПроект #Кейс #ElevatorProject",
    vi: "#DựÁnThangMáy #NghiênCứu #ElevatorProject",
  };
  lines.push(hashtagByLocale[locale]);
  return lines.join("\n");
}
