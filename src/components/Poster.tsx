import { forwardRef } from "react";
import type { ProjectData } from "../types";
import { Building2, Gauge, Layers, Package } from "lucide-react";
import { useTPoster } from "@/i18n";

interface Props {
  data: ProjectData;
}

// Poster is designed on a fixed pixel canvas: 1080 x 1620 (2:3 vertical)
// The wrapper scales it via CSS transform when previewing.
export const POSTER_WIDTH = 1080;
export const POSTER_HEIGHT = 1620;

/* --------------------------------------------------------------------- */
/* THEME 1 · OBSIDIAN (dark)                                              */
/* --------------------------------------------------------------------- */

function StatCard({
  icon,
  value,
  unit,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  unit: string;
  label: string;
}) {
  return (
    <div className="relative bg-ink-800/60 border border-white/5 backdrop-blur-sm p-6 flex flex-col justify-between min-h-[180px] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-gold-500 to-transparent" />
      <div className="flex items-center justify-between">
        <div className="text-cool-500 text-[11px] tracking-[0.2em] uppercase font-medium">
          {label}
        </div>
        <div className="text-gold-500/70">{icon}</div>
      </div>
      <div className="flex items-baseline gap-2">
        <span
          className="font-mono font-bold text-gold-500 leading-none"
          style={{ fontSize: 68, letterSpacing: "-0.03em" }}
        >
          {value || "—"}
        </span>
        <span className="text-cool-400 text-lg font-mono">{unit}</span>
      </div>
    </div>
  );
}

const PosterObsidian = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const t = useTPoster();
  return (
    <div
      ref={ref}
      className="relative bg-ink-900 text-white shadow-poster overflow-hidden poster-grain font-sans"
      style={{
        width: POSTER_WIDTH,
        height: POSTER_HEIGHT,
      }}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1200px 700px at 100% 0%, rgba(232,165,59,0.10) 0%, rgba(232,165,59,0) 55%), radial-gradient(1400px 800px at 0% 100%, rgba(41,69,89,0.6) 0%, rgba(11,27,43,0) 60%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Top brand strip */}
      <div className="relative z-10 flex items-center justify-between px-14 pt-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-gold-500 flex items-center justify-center">
            <Building2 size={18} className="text-gold-500" />
          </div>
          <div className="leading-tight">
            <div
              className="text-white font-bold tracking-[0.2em] text-base"
              style={{ fontFamily: '"Bebas Neue", "Space Grotesk"' }}
            >
              {data.brand}
            </div>
            <div className="text-cool-500 text-[10px] tracking-[0.35em]">
              {data.brandTagline}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-cool-400 text-xs font-mono tracking-widest">
          <span className="w-8 h-[1px] bg-cool-500/60" />
          NO. {data.year || "----"}
        </div>
      </div>

      {/* Hero image */}
      <div className="relative z-10 mx-14 mt-8">
        <div
          className="relative w-full overflow-hidden"
          style={{ height: 640 }}
        >
          {data.mainImage ? (
            <img
              src={data.mainImage}
              alt="hero"
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-ink-800 border border-white/5">
              <div className="text-center text-cool-500">
                <Building2 size={48} className="mx-auto mb-3 opacity-50" />
                <div className="text-sm tracking-widest uppercase">
                  {t("poster_hero_placeholder")}
                </div>
              </div>
            </div>
          )}
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(11,27,43,0) 55%, rgba(11,27,43,0.85) 100%)",
            }}
          />
          {/* Corner accent */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold-500" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold-500" />

          {/* Country flag badge */}
          <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-2 bg-ink-900/70 backdrop-blur-sm border border-white/10">
            {data.countryFlag && (
              <span className="text-2xl leading-none">{data.countryFlag}</span>
            )}
            <span className="text-white text-xs tracking-widest uppercase font-medium">
              {data.country || "LOCATION"}
            </span>
          </div>

          {/* Hero title bottom overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="text-gold-500 text-[11px] tracking-[0.4em] uppercase mb-2 font-medium">
              {data.usage || "Usage"}
            </div>
            <div
              className="text-white font-bold leading-[0.95] mb-2"
              style={{
                fontFamily: '"Bebas Neue", "Space Grotesk", "Inter", sans-serif',
                fontSize: 78,
                letterSpacing: "0.01em",
              }}
            >
              {data.projectName || "Project Name"}
            </div>
            <div
              className="text-cool-400 tracking-[0.15em] text-sm"
              style={{ fontFamily: '"Space Grotesk"' }}
            >
              {data.projectNameEn || "PROJECT SUBTITLE"}
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="relative z-10 mx-14 mt-10 grid grid-cols-4 gap-3">
        <StatCard
          icon={<Building2 size={20} />}
          value={data.units}
          unit={t("poster_unit_units")}
          label={t("poster_stats_elevators")}
        />
        <StatCard
          icon={<Package size={20} />}
          value={data.load}
          unit="kg"
          label={t("poster_stats_load")}
        />
        <StatCard
          icon={<Gauge size={20} />}
          value={data.speed}
          unit="m/s"
          label={t("poster_stats_speed")}
        />
        <StatCard
          icon={<Layers size={20} />}
          value={data.floors}
          unit="F"
          label={t("poster_stats_floors")}
        />
      </div>

      {/* Description + tech + sub images */}
      <div className="relative z-10 mx-14 mt-10 grid grid-cols-12 gap-6">
        {/* Description */}
        <div className="col-span-7 pr-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-gold-500" />
            <span className="text-gold-500 text-[10px] tracking-[0.4em] uppercase font-medium">
              {t("poster_highlights")}
            </span>
          </div>
          <p
            className="text-cool-300 leading-[1.7] text-[15px]"
            style={{ fontFamily: '"Space Grotesk", "Inter", sans-serif' }}
          >
            {data.description || "Project highlights description..."}
          </p>

          {/* Feature tags */}
          {data.features.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-5">
              {data.features.map((f, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 border border-gold-500/40 text-gold-500 text-xs tracking-wider font-medium"
                >
                  {f}
                </span>
              ))}
            </div>
          )}

          {/* Tech row */}
          {(data.driveType || data.controlType) && (
            <div className="mt-6 grid grid-cols-2 gap-4">
              {data.driveType && (
                <div className="border-l-2 border-gold-500/60 pl-3">
                  <div className="text-cool-500 text-[9px] tracking-[0.3em] uppercase mb-1">
                    {t("poster_drive")}
                  </div>
                  <div className="text-white text-sm">{data.driveType}</div>
                </div>
              )}
              {data.controlType && (
                <div className="border-l-2 border-gold-500/60 pl-3">
                  <div className="text-cool-500 text-[9px] tracking-[0.3em] uppercase mb-1">
                    {t("poster_control")}
                  </div>
                  <div className="text-white text-sm">{data.controlType}</div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sub images */}
        <div className="col-span-5 grid grid-cols-1 gap-3">
          {[0, 1, 2].map((i) => {
            const url = data.subImages[i];
            return (
              <div
                key={i}
                className="relative w-full overflow-hidden bg-ink-800 border border-white/5"
                style={{ aspectRatio: "16 / 9" }}
              >
                {url ? (
                  <img
                    src={url}
                    alt={`sub-${i}`}
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-cool-500 text-[10px] tracking-widest uppercase">
                    Detail {i + 1}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom footer */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-14 py-6 flex items-center justify-between border-t border-white/8">
        <div className="flex items-center gap-4">
          <div className="diagonal-accent w-16 h-4 opacity-70" />
          <div className="text-cool-500 text-[10px] tracking-[0.35em] uppercase">
            {t("poster_footer")}
          </div>
        </div>
        <div className="flex items-center gap-6 text-cool-500 text-[10px] tracking-[0.3em] uppercase font-mono">
          <span>{data.year || "YEAR"}</span>
          <span className="w-8 h-[1px] bg-cool-500/50" />
          <span className="text-gold-500">{data.brand}</span>
        </div>
      </div>
    </div>
  );
});
PosterObsidian.displayName = "PosterObsidian";

/* --------------------------------------------------------------------- */
/* THEME 2 · EDITORIAL (light, magazine)                                  */
/* --------------------------------------------------------------------- */

const ED_BG = "#F5F1EA";
const ED_INK = "#1A1A1A";
const ED_MUTED = "#6B6B6B";
const ED_ACCENT = "#9C7B4A";
const ED_LINE = "rgba(26,26,26,0.15)";

const PosterEditorial = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const t = useTPoster();
  const metaLine = [
    data.country || "LOCATION",
    data.year || "YEAR",
    data.usage || "USAGE",
  ]
    .filter(Boolean)
    .join(" · ")
    .toUpperCase();

  return (
    <div
      ref={ref}
      className="relative overflow-hidden poster-grain-light font-sans"
      style={{
        width: POSTER_WIDTH,
        height: POSTER_HEIGHT,
        background: ED_BG,
        color: ED_INK,
      }}
    >
      {/* Subtle paper texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(900px 500px at 8% 0%, rgba(156,123,74,0.06) 0%, rgba(156,123,74,0) 60%), radial-gradient(1000px 600px at 100% 100%, rgba(26,26,26,0.05) 0%, rgba(26,26,26,0) 55%)",
        }}
      />

      {/* Top masthead */}
      <div className="relative z-10 flex items-center justify-between px-14 pt-12">
        <div
          className="flex items-baseline gap-3"
          style={{ color: ED_INK }}
        >
          <span
            className="font-bold tracking-[0.35em] text-[13px]"
            style={{ fontFamily: '"Bebas Neue", "Space Grotesk"' }}
          >
            {data.brand}
          </span>
          <span
            className="tracking-[0.3em] text-[9px]"
            style={{ color: ED_MUTED }}
          >
            {data.brandTagline}
          </span>
        </div>
        <div
          className="flex items-center gap-3 text-[10px] tracking-[0.35em] font-mono"
          style={{ color: ED_MUTED }}
        >
          <span
            className="inline-block w-8 h-[1px]"
            style={{ background: ED_LINE }}
          />
          <span>NO. {data.year || "----"}</span>
          <span
            className="inline-block w-8 h-[1px]"
            style={{ background: ED_LINE }}
          />
          <span style={{ color: ED_ACCENT }}>{t("poster_project_case")}</span>
        </div>
      </div>

      {/* Meta line */}
      <div className="relative z-10 px-14 mt-8">
        <div
          className="flex items-center gap-3 text-[10px] tracking-[0.35em]"
          style={{ color: ED_MUTED }}
        >
          {data.countryFlag && (
            <span className="text-lg leading-none">{data.countryFlag}</span>
          )}
          <span>{metaLine}</span>
        </div>
      </div>

      {/* Hero image */}
      <div className="relative z-10 mx-14 mt-4">
        <div
          className="relative w-full overflow-hidden"
          style={{ height: 560, background: "#EDE7DB" }}
        >
          {data.mainImage ? (
            <img
              src={data.mainImage}
              alt="hero"
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ color: ED_MUTED }}
            >
              <div className="text-center">
                <Building2 size={44} className="mx-auto mb-3 opacity-40" />
                <div className="text-[11px] tracking-[0.35em] uppercase">
                  {t("poster_hero_placeholder")}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Title block */}
      <div className="relative z-10 mx-14 mt-8">
        <div
          className="text-[10px] tracking-[0.4em] uppercase mb-3"
          style={{ color: ED_ACCENT }}
        >
          {data.usage || "Usage"}
        </div>
        <div
          className="font-bold leading-[0.95]"
          style={{
            fontFamily: '"Bebas Neue", "Space Grotesk", "Inter", sans-serif',
            fontSize: 100,
            letterSpacing: "0.005em",
            color: ED_INK,
          }}
        >
          {data.projectName || "Project Name"}
        </div>
        <div
          className="mt-3 text-[13px] tracking-[0.28em] uppercase"
          style={{ color: ED_MUTED, fontFamily: '"Space Grotesk"' }}
        >
          {data.projectNameEn || "PROJECT SUBTITLE"}
        </div>
      </div>

      {/* Stats — inline, hairline top rule, no cards */}
      <div className="relative z-10 mx-14 mt-8">
        <div className="h-[1px] w-full" style={{ background: ED_LINE }} />
        <div className="grid grid-cols-4 pt-4">
          {[
            {
              label: t("poster_stats_elevators"),
              value: data.units,
              unit: t("poster_unit_units"),
            },
            {
              label: t("poster_stats_load"),
              value: data.load,
              unit: "kg",
            },
            {
              label: t("poster_stats_speed"),
              value: data.speed,
              unit: "m/s",
            },
            {
              label: t("poster_stats_floors"),
              value: data.floors,
              unit: "F",
            },
          ].map((s, i) => (
            <div key={i} className="pr-4">
              <div
                className="text-[10px] tracking-[0.35em] uppercase mb-2"
                style={{ color: ED_MUTED }}
              >
                {s.label}
              </div>
              <div className="flex items-baseline gap-1.5">
                <span
                  className="font-bold leading-none"
                  style={{
                    fontFamily: '"Space Grotesk", "JetBrains Mono"',
                    fontSize: 52,
                    letterSpacing: "-0.02em",
                    color: ED_INK,
                  }}
                >
                  {s.value || "—"}
                </span>
                <span
                  className="text-[13px] font-mono"
                  style={{ color: ED_MUTED }}
                >
                  {s.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="relative z-10 mx-14 mt-8 grid grid-cols-12 gap-8">
        <div className="col-span-8">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-[10px] tracking-[0.4em] uppercase font-medium"
              style={{ color: ED_ACCENT }}
            >
              {t("poster_highlights")}
            </span>
            <span
              className="inline-block h-[1px] flex-1"
              style={{ background: ED_ACCENT, opacity: 0.5 }}
            />
          </div>
          <p
            className="leading-[1.75] text-[15px]"
            style={{
              fontFamily: '"Space Grotesk", "Inter", sans-serif',
              color: ED_INK,
            }}
          >
            {data.description || "Project highlights description..."}
          </p>

          {data.features.length > 0 && (
            <div
              className="mt-5 text-[11px] tracking-[0.25em] uppercase leading-[1.9]"
              style={{ color: ED_MUTED }}
            >
              {data.features.map((f, i) => (
                <span key={i}>
                  {i > 0 && (
                    <span className="mx-2" style={{ color: ED_ACCENT }}>
                      ·
                    </span>
                  )}
                  <span style={{ color: ED_INK }}>{f}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Tech column */}
        <div className="col-span-4 space-y-4">
          {data.driveType && (
            <div>
              <div
                className="text-[9px] tracking-[0.35em] uppercase mb-1"
                style={{ color: ED_MUTED }}
              >
                {t("poster_drive")}
              </div>
              <div
                className="text-[13px] font-medium"
                style={{ color: ED_INK }}
              >
                {data.driveType}
              </div>
            </div>
          )}
          {data.controlType && (
            <div>
              <div
                className="text-[9px] tracking-[0.35em] uppercase mb-1"
                style={{ color: ED_MUTED }}
              >
                {t("poster_control")}
              </div>
              <div
                className="text-[13px] font-medium"
                style={{ color: ED_INK }}
              >
                {data.controlType}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sub images row */}
      <div className="relative z-10 mx-14 mt-8 grid grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => {
          const url = data.subImages[i];
          return (
            <div key={i} className="flex flex-col gap-2">
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: "4 / 5",
                  background: "#EDE7DB",
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              >
                {url ? (
                  <img
                    src={url}
                    alt={`sub-${i}`}
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.35em] uppercase"
                    style={{ color: ED_MUTED }}
                  >
                    Detail {i + 1}
                  </div>
                )}
              </div>
              <div
                className="text-[10px] tracking-[0.35em] uppercase font-mono"
                style={{ color: ED_MUTED }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-14 pb-8">
        <div className="h-[1px] w-full mb-4" style={{ background: ED_LINE }} />
        <div className="flex items-center justify-between">
          <div
            className="text-[10px] tracking-[0.4em] uppercase font-bold"
            style={{ color: ED_INK, fontFamily: '"Bebas Neue", "Space Grotesk"' }}
          >
            {data.brand}
          </div>
          <div
            className="text-[10px] tracking-[0.35em] uppercase font-mono"
            style={{ color: ED_MUTED }}
          >
            <span>{data.year || "YEAR"}</span>
            <span className="mx-3" style={{ color: ED_ACCENT }}>
              ·
            </span>
            <span>{t("poster_project_case")}</span>
          </div>
        </div>
      </div>
    </div>
  );
});
PosterEditorial.displayName = "PosterEditorial";

/* --------------------------------------------------------------------- */
/* THEME 3 · MINIMAL (Swiss, black/white + red accent)                    */
/* --------------------------------------------------------------------- */

const MIN_ACCENT = "#D64545";

const PosterMinimal = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const t = useTPoster();
  return (
    <div
      ref={ref}
      className="relative overflow-hidden font-sans"
      style={{
        width: POSTER_WIDTH,
        height: POSTER_HEIGHT,
        background: "#FFFFFF",
        color: "#000000",
      }}
    >
      {/* Top strip */}
      <div className="relative z-10 flex items-center justify-between px-16 pt-14">
        <div className="flex items-baseline gap-3">
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{ background: MIN_ACCENT }}
          />
          <span
            className="text-[12px] tracking-[0.35em] font-bold uppercase"
            style={{ fontFamily: '"Space Grotesk", "Inter"' }}
          >
            {data.brand}
          </span>
        </div>
        <div className="text-[10px] tracking-[0.35em] font-mono uppercase text-black/60">
          {t("poster_project_case")} / {data.year || "----"}
        </div>
      </div>

      {/* Hero image */}
      <div className="relative z-10 mx-16 mt-10">
        <div
          className="relative w-full overflow-hidden"
          style={{ height: 620, background: "#F2F2F2" }}
        >
          {data.mainImage ? (
            <img
              src={data.mainImage}
              alt="hero"
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-black/40">
              <div className="text-center">
                <Building2 size={44} className="mx-auto mb-3 opacity-50" />
                <div className="text-[11px] tracking-[0.35em] uppercase">
                  {t("poster_hero_placeholder")}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Title block */}
      <div className="relative z-10 mx-16 mt-8">
        <div className="flex items-baseline gap-3 text-[10px] tracking-[0.35em] uppercase text-black/60 mb-4">
          {data.countryFlag && (
            <span className="text-base leading-none">{data.countryFlag}</span>
          )}
          <span>{data.country || "LOCATION"}</span>
          <span className="text-black/25">/</span>
          <span style={{ color: MIN_ACCENT }}>{data.usage || "USAGE"}</span>
        </div>
        <div
          className="font-bold leading-[0.9]"
          style={{
            fontFamily: '"Space Grotesk", "Inter", sans-serif',
            fontSize: 96,
            letterSpacing: "-0.03em",
            color: "#000000",
          }}
        >
          {data.projectName || "Project Name"}
        </div>
        <div
          className="mt-4 text-[13px] tracking-[0.25em] uppercase text-black/60"
          style={{ fontFamily: '"Space Grotesk"' }}
        >
          {data.projectNameEn || "PROJECT SUBTITLE"}
        </div>
      </div>

      {/* Stats row */}
      <div className="relative z-10 mx-16 mt-10 grid grid-cols-4 gap-6">
        {[
          {
            label: t("poster_stats_elevators"),
            value: data.units,
            unit: t("poster_unit_units"),
          },
          { label: t("poster_stats_load"), value: data.load, unit: "kg" },
          {
            label: t("poster_stats_speed"),
            value: data.speed,
            unit: "m/s",
          },
          { label: t("poster_stats_floors"), value: data.floors, unit: "F" },
        ].map((s, i) => (
          <div key={i}>
            <div className="text-[10px] tracking-[0.35em] uppercase text-black/50 mb-2">
              {s.label}
            </div>
            <div className="flex items-baseline gap-1.5">
              <span
                className="font-bold leading-none"
                style={{
                  fontFamily: '"Space Grotesk"',
                  fontSize: 48,
                  letterSpacing: "-0.03em",
                }}
              >
                {s.value || "—"}
              </span>
              <span className="text-[12px] font-mono text-black/60">
                {s.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Description + tech */}
      <div className="relative z-10 mx-16 mt-10 grid grid-cols-12 gap-8">
        <div className="col-span-8">
          <div
            className="text-[10px] tracking-[0.4em] uppercase mb-3"
            style={{ color: MIN_ACCENT }}
          >
            {t("poster_highlights")}
          </div>
          <p
            className="leading-[1.7] text-[15px] text-black"
            style={{ fontFamily: '"Space Grotesk", "Inter"' }}
          >
            {data.description || "Project highlights description..."}
          </p>
          {data.features.length > 0 && (
            <div className="mt-5 text-[11px] tracking-[0.28em] uppercase text-black/70 leading-[1.9]">
              {data.features.map((f, i) => (
                <span key={i}>
                  {i > 0 && <span className="mx-2 text-black/25">/</span>}
                  <span>{f}</span>
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="col-span-4 space-y-4">
          {data.driveType && (
            <div>
              <div className="text-[9px] tracking-[0.35em] uppercase text-black/50 mb-1">
                {t("poster_drive")}
              </div>
              <div className="text-[13px] font-medium">{data.driveType}</div>
            </div>
          )}
          {data.controlType && (
            <div>
              <div className="text-[9px] tracking-[0.35em] uppercase text-black/50 mb-1">
                {t("poster_control")}
              </div>
              <div className="text-[13px] font-medium">{data.controlType}</div>
            </div>
          )}
        </div>
      </div>

      {/* Sub images row */}
      <div className="relative z-10 mx-16 mt-8 grid grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => {
          const url = data.subImages[i];
          return (
            <div
              key={i}
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "1 / 1", background: "#F2F2F2" }}
            >
              {url ? (
                <img
                  src={url}
                  alt={`sub-${i}`}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.35em] uppercase text-black/40">
                  Detail {i + 1}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-16 pb-10">
        <div
          className="w-full mb-4"
          style={{ height: 4, background: "#000000" }}
        />
        <div className="flex items-center justify-between text-[10px] tracking-[0.35em] uppercase font-mono text-black/70">
          <div className="flex items-center gap-3">
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: MIN_ACCENT }}
            />
            <span>{data.brand}</span>
          </div>
          <div>
            <span>{data.year || "YEAR"}</span>
            <span className="mx-3 text-black/30">/</span>
            <span>{t("poster_footer")}</span>
          </div>
        </div>
      </div>
    </div>
  );
});
PosterMinimal.displayName = "PosterMinimal";

/* --------------------------------------------------------------------- */
/* Theme dispatcher                                                       */
/* --------------------------------------------------------------------- */

export const Poster = forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const theme = data.theme || "obsidian";
  if (theme === "editorial") return <PosterEditorial ref={ref} data={data} />;
  if (theme === "minimal") return <PosterMinimal ref={ref} data={data} />;
  return <PosterObsidian ref={ref} data={data} />;
});
Poster.displayName = "Poster";
