import type { ProjectData, PosterTheme } from "../types";
import { ImageUpload } from "./ImageUpload";
import {
  Building2,
  MapPin,
  Gauge,
  Package,
  Layers,
  Cpu,
  Sparkles,
  Images,
  X,
  Plus,
  Calendar,
  Hash,
  BookOpen,
} from "lucide-react";
import { useMemo, useState } from "react";
import { getUsagePresets, useI18n, useT } from "@/i18n";
import type { DictKey } from "@/i18n";
import {
  categoryLabelKey,
  categoryUsageEn,
  descriptionTemplates,
  styleLabelKey,
  type NarrativeStyle,
  type UsageCategory,
} from "@/templates/descriptions";

interface Props {
  data: ProjectData;
  update: <K extends keyof ProjectData>(key: K, value: ProjectData[K]) => void;
}

const flagPresets = [
  { code: "CN", flag: "🇨🇳", zh: "中国", en: "China" },
  { code: "US", flag: "🇺🇸", zh: "美国", en: "USA" },
  { code: "SG", flag: "🇸🇬", zh: "新加坡", en: "Singapore" },
  { code: "AE", flag: "🇦🇪", zh: "阿联酋", en: "UAE" },
  { code: "SA", flag: "🇸🇦", zh: "沙特", en: "Saudi Arabia" },
  { code: "JP", flag: "🇯🇵", zh: "日本", en: "Japan" },
  { code: "KR", flag: "🇰🇷", zh: "韩国", en: "South Korea" },
  { code: "GB", flag: "🇬🇧", zh: "英国", en: "United Kingdom" },
  { code: "DE", flag: "🇩🇪", zh: "德国", en: "Germany" },
  { code: "FR", flag: "🇫🇷", zh: "法国", en: "France" },
  { code: "IT", flag: "🇮🇹", zh: "意大利", en: "Italy" },
  { code: "AU", flag: "🇦🇺", zh: "澳大利亚", en: "Australia" },
  { code: "CA", flag: "🇨🇦", zh: "加拿大", en: "Canada" },
  { code: "IN", flag: "🇮🇳", zh: "印度", en: "India" },
  { code: "TH", flag: "🇹🇭", zh: "泰国", en: "Thailand" },
  { code: "VN", flag: "🇻🇳", zh: "越南", en: "Vietnam" },
  { code: "MY", flag: "🇲🇾", zh: "马来西亚", en: "Malaysia" },
  { code: "ID", flag: "🇮🇩", zh: "印尼", en: "Indonesia" },
  { code: "BR", flag: "🇧🇷", zh: "巴西", en: "Brazil" },
  { code: "RU", flag: "🇷🇺", zh: "俄罗斯", en: "Russia" },
];

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white border border-ink-900/8 rounded-lg overflow-hidden">
      <header className="flex items-center gap-2 px-4 py-3 border-b border-ink-900/6 bg-gradient-to-r from-ink-900/[0.02] to-transparent">
        <div className="text-gold-500">{icon}</div>
        <h3 className="text-[13px] font-semibold tracking-wide text-ink-900 uppercase">
          {title}
        </h3>
      </header>
      <div className="p-4 space-y-3">{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11px] font-medium tracking-wider uppercase text-cool-500">
          {label}
        </span>
        {hint && <span className="text-[10px] text-cool-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

const inputCls =
  "w-full px-3 py-2 text-sm bg-white border border-ink-900/12 rounded-md focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/40 transition placeholder:text-cool-400";

export function EditorPanel({ data, update }: Props) {
  const [featureInput, setFeatureInput] = useState("");
  const [tplCategory, setTplCategory] = useState<"all" | UsageCategory>("all");
  const [tplStyle, setTplStyle] = useState<"all" | NarrativeStyle>("all");
  const t = useT();
  const locale = useI18n((s) => s.locale);
  const usagePresets = getUsagePresets(locale);

  const filteredTemplates = useMemo(() => {
    return descriptionTemplates.filter((tpl) => {
      if (tplCategory !== "all" && tpl.category !== tplCategory) return false;
      if (tplStyle !== "all" && tpl.style !== tplStyle) return false;
      return true;
    });
  }, [tplCategory, tplStyle]);

  const applyTemplate = (tpl: (typeof descriptionTemplates)[number]) => {
    if (
      data.features.length > 0 &&
      !confirm(t("template_confirm_replace"))
    ) {
      // keep description update but skip features overwrite
      update("description", tpl.en);
      if (!data.usage) update("usage", categoryUsageEn[tpl.category]);
      return;
    }
    update("description", tpl.en);
    update("features", [...tpl.features]);
    if (!data.usage) update("usage", categoryUsageEn[tpl.category]);
  };

  const themes: { value: PosterTheme; labelKey: DictKey; swatch: string }[] = [
    { value: "obsidian", labelKey: "theme_obsidian", swatch: "#0B1B2B" },
    { value: "editorial", labelKey: "theme_editorial", swatch: "#F5F1EA" },
    { value: "minimal", labelKey: "theme_minimal", swatch: "#FFFFFF" },
  ];

  const addFeature = () => {
    const v = featureInput.trim();
    if (!v) return;
    if (data.features.includes(v)) return;
    update("features", [...data.features, v]);
    setFeatureInput("");
  };

  const removeFeature = (i: number) =>
    update(
      "features",
      data.features.filter((_, idx) => idx !== i),
    );

  const updateSubImage = (index: number, url: string) => {
    const next = [...data.subImages];
    if (url === "") next.splice(index, 1);
    else next[index] = url;
    update("subImages", next);
  };

  const addSubImage = (url: string) => {
    if (data.subImages.length >= 3) return;
    update("subImages", [...data.subImages, url]);
  };

  return (
    <div className="editor-scroll h-full overflow-y-auto p-6 space-y-4">
      {/* Poster theme selector */}
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="text-[11px] font-medium tracking-wider uppercase text-cool-500">
          {t("poster_theme")}
        </div>
        <div className="inline-flex bg-white border border-ink-900/10 rounded-md p-0.5">
          {themes.map((th) => {
            const active = data.theme === th.value;
            return (
              <button
                key={th.value}
                type="button"
                onClick={() => update("theme", th.value)}
                className={`px-2.5 py-1.5 rounded text-[11px] font-medium tracking-wider uppercase transition flex items-center gap-1.5 ${
                  active
                    ? "bg-ink-900 text-white"
                    : "text-cool-500 hover:text-ink-900"
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 rounded-sm border border-ink-900/15"
                  style={{ background: th.swatch }}
                />
                {t(th.labelKey)}
              </button>
            );
          })}
        </div>
      </div>

      <Section title={t("section_basic")} icon={<Building2 size={16} />}>
        <Field label={t("field_project_name_cn")}>
          <input
            className={inputCls}
            value={data.projectName}
            onChange={(e) => update("projectName", e.target.value)}
            placeholder={t("ph_project_name_cn")}
          />
        </Field>
        <Field label={t("field_project_name_en")}>
          <input
            className={inputCls}
            value={data.projectNameEn}
            onChange={(e) => update("projectNameEn", e.target.value)}
            placeholder={t("ph_project_name_en")}
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("field_country")}>
            <div className="flex gap-2">
              <select
                className="w-14 px-2 py-2 text-lg bg-white border border-ink-900/12 rounded-md focus:outline-none focus:border-gold-500"
                value={data.countryFlag}
                onChange={(e) => update("countryFlag", e.target.value)}
              >
                <option value="">🏳️</option>
                {flagPresets.map((f) => (
                  <option key={f.code} value={f.flag}>
                    {f.flag} {locale === "zh" ? f.zh : f.en}
                  </option>
                ))}
              </select>
              <input
                className={inputCls + " flex-1"}
                value={data.country}
                onChange={(e) => update("country", e.target.value)}
                placeholder={t("ph_country")}
              />
            </div>
          </Field>
          <Field label={t("field_year")}>
            <div className="relative">
              <Calendar
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                className={inputCls + " pl-8"}
                value={data.year}
                onChange={(e) => update("year", e.target.value)}
                placeholder={t("ph_year")}
              />
            </div>
          </Field>
        </div>
        <Field label={t("field_usage")}>
          <input
            className={inputCls}
            value={data.usage}
            onChange={(e) => update("usage", e.target.value)}
            placeholder={t("ph_usage")}
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {usagePresets.map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => update("usage", u)}
                className="px-2 py-0.5 text-[11px] rounded-full border border-ink-900/10 text-cool-500 hover:border-gold-500 hover:text-gold-500 transition"
              >
                {u}
              </button>
            ))}
          </div>
        </Field>
      </Section>

      <Section title={t("section_specs")} icon={<Gauge size={16} />}>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("field_units")} hint="Units">
            <div className="relative">
              <Hash
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                type="number"
                className={inputCls + " pl-8 font-mono"}
                value={data.units}
                onChange={(e) => update("units", e.target.value)}
                placeholder="12"
              />
            </div>
          </Field>
          <Field label={t("field_floors")} hint="Floors">
            <div className="relative">
              <Layers
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                type="number"
                className={inputCls + " pl-8 font-mono"}
                value={data.floors}
                onChange={(e) => update("floors", e.target.value)}
                placeholder="58"
              />
            </div>
          </Field>
          <Field label={t("field_load")} hint="Load">
            <div className="relative">
              <Package
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                type="number"
                className={inputCls + " pl-8 font-mono"}
                value={data.load}
                onChange={(e) => update("load", e.target.value)}
                placeholder="1600"
              />
            </div>
          </Field>
          <Field label={t("field_speed")} hint="Speed">
            <div className="relative">
              <Gauge
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                type="text"
                className={inputCls + " pl-8 font-mono"}
                value={data.speed}
                onChange={(e) => update("speed", e.target.value)}
                placeholder="6.0"
              />
            </div>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("field_drive")}>
            <div className="relative">
              <Cpu
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                className={inputCls + " pl-8"}
                value={data.driveType}
                onChange={(e) => update("driveType", e.target.value)}
                placeholder={t("ph_drive")}
              />
            </div>
          </Field>
          <Field label={t("field_control")}>
            <div className="relative">
              <Cpu
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-400"
              />
              <input
                className={inputCls + " pl-8"}
                value={data.controlType}
                onChange={(e) => update("controlType", e.target.value)}
                placeholder={t("ph_control")}
              />
            </div>
          </Field>
        </div>
      </Section>

      <Section title={t("section_templates")} icon={<BookOpen size={16} />}>
        <p className="text-[11px] leading-relaxed text-cool-500">
          {t("template_hint")}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-[10px] font-medium tracking-wider uppercase text-cool-500 mb-1">
              {t("template_filter_category")}
            </div>
            <select
              className={inputCls}
              value={tplCategory}
              onChange={(e) =>
                setTplCategory(
                  e.target.value as "all" | UsageCategory,
                )
              }
            >
              <option value="all">{t("template_filter_all")}</option>
              {(
                Object.keys(categoryLabelKey) as UsageCategory[]
              ).map((c) => (
                <option key={c} value={c}>
                  {t(categoryLabelKey[c] as DictKey)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="text-[10px] font-medium tracking-wider uppercase text-cool-500 mb-1">
              {t("template_filter_style")}
            </div>
            <select
              className={inputCls}
              value={tplStyle}
              onChange={(e) =>
                setTplStyle(e.target.value as "all" | NarrativeStyle)
              }
            >
              <option value="all">{t("template_filter_all")}</option>
              {(
                Object.keys(styleLabelKey) as NarrativeStyle[]
              ).map((s) => (
                <option key={s} value={s}>
                  {t(styleLabelKey[s] as DictKey)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="max-h-[220px] overflow-y-auto editor-scroll -mx-1 px-1 space-y-2">
          {filteredTemplates.length === 0 && (
            <div className="text-[11px] text-cool-400 text-center py-4">
              —
            </div>
          )}
          {filteredTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="border border-ink-900/8 rounded-md p-3 bg-ink-900/[0.015] hover:border-gold-500/40 transition"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-ink-900 leading-tight truncate">
                    {tpl.titleEn}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-ink-900/[0.06] text-cool-600 tracking-wider uppercase">
                      {t(categoryLabelKey[tpl.category] as DictKey)}
                    </span>
                    <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-gold-500/10 text-gold-500 tracking-wider uppercase">
                      {t(styleLabelKey[tpl.style] as DictKey)}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => applyTemplate(tpl)}
                  className="shrink-0 px-2.5 py-1 text-[11px] font-semibold rounded bg-ink-900 text-white hover:bg-ink-800 transition"
                >
                  {t("template_apply")}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 min-w-0">
                <div className="min-w-0">
                  <div className="text-[10px] font-medium tracking-wider uppercase text-cool-500 mb-1">
                    {t("template_zh_ref")}
                  </div>
                  <div className="text-[11px] leading-[1.55] text-cool-500 break-words">
                    {tpl.titleZh} — {tpl.zh}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-medium tracking-wider uppercase text-cool-500 mb-1">
                    {t("template_en_output")}
                  </div>
                  <div className="text-[11px] leading-[1.55] text-ink-900 break-words">
                    {tpl.en}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {tpl.features.map((f, i) => (
                  <span
                    key={i}
                    className="px-1.5 py-0.5 text-[10px] rounded bg-ink-900/[0.05] text-cool-600"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t("section_highlights")} icon={<Sparkles size={16} />}>
        <Field label={t("field_description")}>
          <textarea
            className={inputCls + " min-h-[100px] resize-y leading-relaxed"}
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder={t("ph_description")}
          />
        </Field>
        <Field label={t("field_features")} hint={`${data.features.length}/8`}>
          <div className="flex gap-2">
            <input
              className={inputCls + " flex-1"}
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addFeature();
                }
              }}
              placeholder={t("ph_feature")}
              disabled={data.features.length >= 8}
            />
            <button
              type="button"
              onClick={addFeature}
              disabled={data.features.length >= 8}
              className="px-3 py-2 bg-ink-900 text-white rounded-md text-sm font-medium hover:bg-ink-800 transition disabled:opacity-40 flex items-center gap-1"
            >
              <Plus size={14} />
              {t("action_add")}
            </button>
          </div>
          {data.features.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {data.features.map((f, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-gold-500/10 text-gold-500 border border-gold-500/30 rounded text-xs font-medium"
                >
                  {f}
                  <button
                    type="button"
                    onClick={() => removeFeature(i)}
                    className="hover:text-ink-900"
                    aria-label="Remove"
                  >
                    <X size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </Field>
      </Section>

      <Section title={t("section_images")} icon={<Images size={16} />}>
        <ImageUpload
          label={t("hero_label")}
          value={data.mainImage}
          onChange={(url) => update("mainImage", url)}
          height="h-56"
        />
        <div>
          <div className="text-[11px] font-medium tracking-wider uppercase text-cool-500 mb-1.5">
            {t("sub_label")}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => {
              const existing = data.subImages[i];
              if (existing || i < data.subImages.length) {
                return (
                  <ImageUpload
                    key={i}
                    label=""
                    value={existing ?? ""}
                    onChange={(url) => updateSubImage(i, url)}
                    aspect="aspect-square"
                  />
                );
              }
              if (i === data.subImages.length) {
                return (
                  <ImageUpload
                    key={i}
                    label=""
                    value=""
                    onChange={(url) => addSubImage(url)}
                    aspect="aspect-square"
                  />
                );
              }
              return (
                <div
                  key={i}
                  className="aspect-square rounded-md bg-ink-900/[0.03] border border-dashed border-ink-900/10"
                />
              );
            })}
          </div>
        </div>
      </Section>

      <div className="flex items-start gap-2 p-3 rounded-md bg-ink-900/[0.03] border border-ink-900/8 text-[11px] text-cool-500 leading-relaxed">
        <MapPin size={12} className="text-gold-500 mt-0.5 shrink-0" />
        {t("local_only_note")}
      </div>
    </div>
  );
}
