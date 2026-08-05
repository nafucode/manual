import { useEffect, useMemo, useRef, useState, forwardRef } from "react";
import { Link } from "react-router-dom";
import { toPng } from "html-to-image";
import { ArrowLeft, Building2, Check, Clipboard, Download, Images, Linkedin, RotateCcw, Users } from "lucide-react";
import { ImageUpload } from "@/components/ImageUpload";

const WIDTH = 1080;
const HEIGHT = 1350;
const STORAGE_KEY = "factory_visit_poster_v1";

type VisitData = {
  guest: string;
  country: string;
  flag: string;
  date: string;
  headline: string;
  summary: string;
  moments: string[];
  mainImage: string;
  images: string[];
  brand: string;
  website: string;
  theme: "blue" | "sand";
};

const initialData: VisitData = {
  guest: "Our Global Partners",
  country: "Indonesia",
  flag: "🇮🇩",
  date: new Date().toISOString().slice(0, 10),
  headline: "WELCOME TO XINFUJI",
  summary: "A meaningful day of factory exploration, technical exchange and conversations about building a stronger partnership together.",
  moments: ["Factory Tour", "Technical Exchange", "Future Cooperation"],
  mainImage: "",
  images: [],
  brand: "XINFUJI ELEVATOR",
  website: "www.xinfuji.com",
  theme: "blue",
};

const input = "w-full px-3 py-2.5 text-sm bg-white border border-ink-900/12 rounded-md focus:outline-none focus:border-[#0A66C2] focus:ring-2 focus:ring-[#0A66C2]/10 transition";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="block mb-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-cool-500">{label}</span>{children}</label>;
}

const VisitPoster = forwardRef<HTMLDivElement, { data: VisitData }>(({ data }, ref) => {
  const sand = data.theme === "sand";
  return (
    <div ref={ref} className={`relative overflow-hidden font-sans ${sand ? "bg-[#f2eee6] text-[#152232]" : "bg-[#071d33] text-white"}`} style={{ width: WIDTH, height: HEIGHT }}>
      <div className={`absolute top-0 left-0 h-3 w-full ${sand ? "bg-[#d36a3a]" : "bg-[#35a7ff]"}`} />
      <div className="absolute inset-x-0 top-0 h-[470px] opacity-70" style={{ background: sand ? "radial-gradient(circle at 90% 10%, #e7bb8b 0, transparent 56%)" : "radial-gradient(circle at 88% 0%, #0A66C2 0, transparent 60%)" }} />
      <header className="relative z-10 flex items-center justify-between px-16 pt-14 pb-10">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-full flex items-center justify-center ${sand ? "bg-[#152232] text-white" : "bg-white text-[#071d33]"}`}><Building2 size={27} /></div>
          <div><div className="text-[19px] font-black tracking-[0.2em]">{data.brand}</div><div className={`mt-1 text-[10px] tracking-[0.35em] uppercase ${sand ? "text-[#152232]/55" : "text-white/55"}`}>Global partnership · Factory visit</div></div>
        </div>
        <div className={`px-5 py-2 rounded-full text-[12px] font-bold tracking-[0.18em] uppercase ${sand ? "bg-white/70" : "bg-white/10 border border-white/15"}`}>{data.flag} {data.country}</div>
      </header>

      <section className="relative z-10 px-16">
        <div className={`text-[13px] font-bold tracking-[0.35em] uppercase ${sand ? "text-[#d36a3a]" : "text-[#58b9ff]"}`}>Customer visit · {data.date}</div>
        <h1 className="mt-4 max-w-[900px] text-[62px] leading-[0.98] font-black tracking-[-0.035em]">{data.headline}</h1>
        <p className={`mt-5 text-[22px] font-medium ${sand ? "text-[#152232]/70" : "text-white/70"}`}>Welcoming {data.guest} from {data.country}</p>
      </section>

      <section className="relative z-10 px-16 mt-10">
        <div className="relative h-[570px] rounded-[26px] overflow-hidden bg-black/10 shadow-2xl">
          {data.mainImage ? <img src={data.mainImage} className="w-full h-full object-cover" /> : <div className={`w-full h-full flex flex-col items-center justify-center gap-4 ${sand ? "bg-[#ded7cc] text-[#152232]/45" : "bg-white/5 text-white/45"}`}><Users size={60} /><span className="text-[16px] tracking-[0.22em] uppercase">Main group photo</span></div>}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 to-transparent" />
          <div className="absolute bottom-7 left-8 right-8 flex gap-3">{data.moments.filter(Boolean).map((m) => <span key={m} className="px-4 py-2 rounded-full bg-white/90 text-[#071d33] text-[11px] font-bold tracking-[0.12em] uppercase">{m}</span>)}</div>
        </div>
      </section>

      <section className="relative z-10 grid grid-cols-[1.3fr_.9fr] gap-8 px-16 pt-8">
        <p className={`text-[17px] leading-[1.55] ${sand ? "text-[#152232]/74" : "text-white/72"}`}>{data.summary}</p>
        <div className="grid grid-cols-3 gap-3">{[0,1,2].map((i) => <div key={i} className={`aspect-square rounded-xl overflow-hidden ${sand ? "bg-[#ded7cc]" : "bg-white/7"}`}>{data.images[i] ? <img src={data.images[i]} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center opacity-30"><Images size={22}/></div>}</div>)}</div>
      </section>

      <footer className={`absolute bottom-0 inset-x-16 h-20 border-t flex items-center justify-between ${sand ? "border-[#152232]/12" : "border-white/12"}`}>
        <span className="text-[12px] font-bold tracking-[0.2em] uppercase">Together, we elevate the future.</span><span className={`text-[12px] tracking-[0.18em] ${sand ? "text-[#152232]/55" : "text-white/55"}`}>{data.website}</span>
      </footer>
    </div>
  );
});
VisitPoster.displayName = "VisitPoster";

export default function FactoryVisit() {
  const [data, setData] = useState<VisitData>(() => { try { return { ...initialData, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") }; } catch { return initialData; } });
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const posterRef = useRef<HTMLDivElement>(null);
  const update = <K extends keyof VisitData>(key: K, value: VisitData[K]) => setData((d) => ({ ...d, [key]: value }));
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(data)), [data]);

  const caption = useMemo(() => `We were delighted to welcome ${data.guest} from ${data.country} to the XINFUJI factory.\n\nDuring the visit, we explored our production facilities, quality-control processes and elevator solutions, while exchanging ideas about future cooperation.\n\nThank you for your trust and visit. We look forward to building a strong and lasting partnership.\n\n#FactoryVisit #ElevatorIndustry #XINFUJI #GlobalPartnership #MadeInChina`, [data.guest, data.country]);

  const exportPng = async () => { if (!posterRef.current || exporting) return; setExporting(true); try { const url = await toPng(posterRef.current, { width: WIDTH, height: HEIGHT, pixelRatio: 2, cacheBust: true }); const a = document.createElement("a"); a.href = url; a.download = `XINFUJI_${data.country.replace(/\s+/g, "_")}_Factory_Visit.png`; a.click(); } finally { setExporting(false); } };
  const copyCaption = async () => { await navigator.clipboard.writeText(caption); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const setImage = (index: number, value: string) => { const next = [...data.images]; if (value) next[index] = value; else next.splice(index, 1); update("images", next); };

  return <div className="min-h-screen lg:h-screen flex flex-col bg-[#eef1f5]">
    <header className="h-16 shrink-0 px-5 bg-white border-b border-ink-900/8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3"><Link to="/" className="w-9 h-9 rounded-md border border-ink-900/10 flex items-center justify-center hover:bg-ink-900/5" aria-label="Back"><ArrowLeft size={16}/></Link><div><div className="text-sm font-black tracking-[0.12em] uppercase">Customer Factory Visit</div><div className="text-[10px] text-cool-500 tracking-wider">LinkedIn POSTER STUDIO · 1080 × 1350</div></div></div>
      <div className="flex gap-2"><button onClick={() => { if (confirm("Reset this poster?")) setData(initialData); }} className="px-3 py-2 text-xs text-cool-500 flex items-center gap-1.5"><RotateCcw size={14}/> Reset</button><button onClick={copyCaption} className="px-3 py-2 rounded-md border border-ink-900/12 text-xs font-semibold flex items-center gap-1.5">{copied ? <Check size={14}/> : <Clipboard size={14}/>} {copied ? "Copied" : "Copy caption"}</button><button onClick={exportPng} className="px-4 py-2 rounded-md bg-[#0A66C2] text-white text-xs font-bold flex items-center gap-1.5"><Download size={14}/> {exporting ? "Exporting…" : "Export PNG"}</button></div>
    </header>
    <div className="flex-1 lg:flex overflow-hidden">
      <aside className="lg:w-[430px] shrink-0 overflow-y-auto p-5 space-y-5 bg-[#f7f8fa] border-r border-ink-900/8">
        <div className="bg-white rounded-xl border border-ink-900/8 p-4 space-y-3"><div className="text-xs font-black tracking-widest uppercase flex items-center gap-2"><Users size={15} className="text-[#0A66C2]"/> Visit details</div><Field label="Guest / Company"><input className={input} value={data.guest} onChange={e=>update("guest",e.target.value)}/></Field><div className="grid grid-cols-[72px_1fr] gap-2"><Field label="Flag"><input className={input} value={data.flag} onChange={e=>update("flag",e.target.value)}/></Field><Field label="Country"><input className={input} value={data.country} onChange={e=>update("country",e.target.value)}/></Field></div><Field label="Visit date"><input type="date" className={input} value={data.date} onChange={e=>update("date",e.target.value)}/></Field><Field label="Headline"><input className={input} value={data.headline} onChange={e=>update("headline",e.target.value.toUpperCase())}/></Field><Field label="Visit summary"><textarea rows={4} className={input} value={data.summary} onChange={e=>update("summary",e.target.value)}/></Field></div>
        <div className="bg-white rounded-xl border border-ink-900/8 p-4 space-y-3"><div className="text-xs font-black tracking-widest uppercase flex items-center gap-2"><Images size={15} className="text-[#0A66C2]"/> Photos</div><ImageUpload label="Main group photo" value={data.mainImage} onChange={v=>update("mainImage",v)} aspect="aspect-[16/10]"/><div className="grid grid-cols-3 gap-2">{[0,1,2].map(i=><ImageUpload key={i} label={`Photo ${i+2}`} value={data.images[i]||""} onChange={v=>setImage(i,v)} aspect="aspect-square"/>)}</div></div>
        <div className="bg-white rounded-xl border border-ink-900/8 p-4 space-y-3"><div className="text-xs font-black tracking-widest uppercase">Story highlights</div>{data.moments.map((m,i)=><input key={i} className={input} value={m} onChange={e=>{const next=[...data.moments]; next[i]=e.target.value; update("moments",next)}}/>)}<div className="grid grid-cols-2 gap-2"><button onClick={()=>update("theme","blue")} className={`p-3 rounded-md border text-xs font-bold ${data.theme==="blue"?"border-[#0A66C2] ring-2 ring-[#0A66C2]/10":"border-ink-900/10"}`}>Executive Blue</button><button onClick={()=>update("theme","sand")} className={`p-3 rounded-md border text-xs font-bold ${data.theme==="sand"?"border-[#d36a3a] ring-2 ring-[#d36a3a]/10":"border-ink-900/10"}`}>Warm Editorial</button></div></div>
        <div className="bg-[#071d33] text-white rounded-xl p-4"><div className="flex items-center justify-between mb-3"><div className="text-xs font-black tracking-widest uppercase flex items-center gap-2"><Linkedin size={15}/> LinkedIn caption</div><button onClick={copyCaption} className="text-[10px] text-white/60 hover:text-white">COPY</button></div><p className="text-xs leading-relaxed text-white/65 whitespace-pre-line line-clamp-6">{caption}</p></div>
      </aside>
      <main className="flex-1 min-h-[700px] overflow-auto p-8 flex items-center justify-center" style={{backgroundImage:"radial-gradient(circle,rgba(11,27,43,.09) 1px,transparent 1px)",backgroundSize:"20px 20px"}}><div className="origin-center shadow-2xl" style={{width:WIDTH*.48,height:HEIGHT*.48}}><div style={{transform:"scale(.48)",transformOrigin:"top left",width:WIDTH,height:HEIGHT}}><VisitPoster ref={posterRef} data={data}/></div></div></main>
    </div>
  </div>;
}
