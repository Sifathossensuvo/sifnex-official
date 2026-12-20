import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useI18n } from "../i18n";

export function Showcase() {
  const { d } = useI18n();
  const s = d.showcase;
  const [i, setI] = useState(0);
  const cur = s.tabs[i] ?? s.tabs[0]!;
  return (
    <section id="see-it" className="section pt-0">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 className="h2">{s.title}</h2><p className="lead mt-4">{s.intro}</p></div>
          <div role="tablist" aria-label={s.title} className="inline-flex flex-wrap gap-1 rounded-2xl border border-haze bg-white/[0.03] p-1">
            {s.tabs.map((t, n) => (
              <button key={t.id} role="tab" aria-selected={n === i} aria-controls="shot-panel" id={`shot-${t.id}`} onClick={() => setI(n)}
                onKeyDown={(e) => { if (e.key === "ArrowRight") setI((n + 1) % s.tabs.length); if (e.key === "ArrowLeft") setI((n - 1 + s.tabs.length) % s.tabs.length); }}
                className={`h-10 rounded-xl px-4 text-sm font-semibold transition ${n === i ? "bg-violet text-[#120d2e]" : "text-mist hover:text-moon"}`}>{t.label}</button>
            ))}
          </div>
        </div>
        <div id="shot-panel" role="tabpanel" aria-labelledby={`shot-${cur.id}`} className="relative mt-10">
          <div aria-hidden className="absolute -inset-x-8 -inset-y-6 rounded-[3rem] bg-[radial-gradient(55%_55%_at_50%_50%,rgba(139,124,246,0.22),transparent_70%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-haze bg-panel shadow-[0_60px_110px_-45px_rgba(0,0,0,0.95)]">
            <div className="flex h-10 items-center gap-2 border-b border-haze bg-dusk px-4" aria-hidden>
              {["#ff6b7a", "#ffb454", "#63e6b0"].map((c) => <span key={c} className="size-3 rounded-full opacity-70" style={{ background: c }} />)}
              <span className="mono ml-3 text-[0.75rem] text-mist/70">SIFNEX</span>
            </div>
            <div className="relative aspect-[1440/900]">
              <AnimatePresence mode="wait">
                <motion.img key={cur.id} src={cur.src} alt={cur.alt} width={1500} height={938} loading="lazy" className="absolute inset-0 size-full object-cover"
                  initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} />
              </AnimatePresence>
            </div>
          </div>
          <p className="relative mt-5 text-center text-mist">{cur.cap}</p>
        </div>
      </div>
    </section>
  );
}
