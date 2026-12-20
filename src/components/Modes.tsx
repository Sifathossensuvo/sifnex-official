import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useI18n } from "../i18n";
import { Check, Cross, Shield } from "./icons";

type St = "allow" | "ask" | "auto" | "no";
// Truth table of what each mode can do (matches the app's real permission rules).
const MATRIX: Record<string, St[]> = {
  ask: ["allow", "no", "no", "no"], plan: ["allow", "no", "no", "no"],
  agent: ["allow", "ask", "ask", "ask"], auto: ["allow", "auto", "auto", "ask"],
};
const STYLE: Record<St, string> = {
  allow: "border-mint/35 bg-mint/10 text-mint", ask: "border-amber/40 bg-amber/10 text-amber",
  auto: "border-violet/45 bg-violet/15 text-violet-soft", no: "border-haze bg-white/[0.03] text-mist/60",
};
const Icon = ({ s }: { s: St }) => (s === "allow" ? <Check size={16} /> : s === "ask" ? <Shield size={16} /> : s === "auto" ? <span aria-hidden className="text-sm">⚡</span> : <Cross size={16} />);

export function Modes() {
  const { d } = useI18n();
  const m = d.modes;
  const [i, setI] = useState(2);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = m.items[i] ?? m.items[0]!;
  const states = MATRIX[cur.id] ?? MATRIX["ask"]!;

  const onKey = (e: React.KeyboardEvent) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const n = (i + next + m.items.length) % m.items.length;
    setI(n); refs.current[n]?.focus();
  };

  return (
    <section id="modes" className="section">
      <div className="wrap">
        <div className="max-w-3xl"><h2 className="h2">{m.title}</h2><p className="lead mt-5">{m.intro}</p></div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div role="tablist" aria-orientation="vertical" aria-label={m.title} onKeyDown={onKey} className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-1">
            {m.items.map((it, n) => (
              <button key={it.id} ref={(el) => { refs.current[n] = el; }} role="tab" id={`mode-tab-${it.id}`} aria-selected={n === i} aria-controls="mode-panel" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
                className={`relative rounded-2xl px-5 py-4 text-left transition-colors lg:px-6 lg:py-5 ${n === i ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}>
                {n === i && <motion.span layoutId="mode-bar" className="absolute inset-y-4 left-0 w-1 rounded-full bg-violet" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className={`block font-display text-[clamp(1.7rem,3vw,2.6rem)] font-extrabold leading-none tracking-tight transition-colors ${n === i ? "text-moon" : "text-mist/70"}`}>{it.name}</span>
                <span className={`mt-1.5 block text-[0.95rem] transition-colors ${n === i ? "text-mist" : "text-mist/50"}`}>{it.line}</span>
              </button>
            ))}
          </div>

          <div id="mode-panel" role="tabpanel" aria-labelledby={`mode-tab-${cur.id}`} className="surface relative overflow-hidden p-6 md:p-9">
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                <p className="text-sm font-semibold text-mist">{m.tryPrompt}</p>
                <p className="mt-2 rounded-2xl border border-haze bg-midnight/70 px-5 py-4 font-display text-xl font-semibold leading-snug md:text-2xl">“{cur.example}”</p>
                <p className="mt-6 max-w-xl text-[1.05rem] text-moon/90">{cur.body}</p>
                <ul className="mt-8 grid gap-2.5">
                  {m.caps.map((c, k) => {
                    const s = states[k] ?? "no";
                    return (
                      <li key={c} className="flex items-center justify-between gap-4 border-b border-haze/70 pb-2.5 last:border-0">
                        <span className={s === "no" ? "text-mist/60" : "text-moon"}>{c}</span>
                        <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + k * 0.06, duration: 0.3 }} className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold ${STYLE[s]}`}>
                          <Icon s={s} />{m.states[s]}
                        </motion.span>
                      </li>
                    );
                  })}
                </ul>
                {cur.id === "auto" && <p className="mt-5 text-[0.82rem] leading-relaxed text-mist">{m.note}</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
