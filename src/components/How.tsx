import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { useI18n } from "../i18n";
import { Check, Folder, Key, Shield, Terminal } from "./icons";

const ICONS = [Key, Folder, Terminal, Shield, Check];

export function How() {
  const { d } = useI18n();
  const h = d.how;
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.6", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(h.steps.length - 1, Math.max(0, Math.floor(v * h.steps.length - 0.0001)))));

  return (
    <section id="how" className="section border-y border-haze bg-dusk/40">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="h2">{h.title}</h2>
          <div className="mt-10 hidden items-center gap-3 lg:flex" aria-hidden>
            {h.steps.map((_, n) => <span key={n} className={`h-1.5 rounded-full transition-all duration-500 ${n <= active ? "w-10 bg-violet" : "w-5 bg-white/15"}`} />)}
          </div>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-haze md:left-[2.1rem]"><motion.div className="h-full w-full origin-top bg-violet" style={{ scaleY: fill }} /></div>
          <ol ref={list} className="space-y-10 md:space-y-14">
            {h.steps.map((s, n) => {
              const I = ICONS[n] ?? Check;
              const on = n <= active;
              return (
                <li key={s.t} className="relative flex gap-5 md:gap-8">
                  <span className={`relative z-10 grid size-[3.3rem] shrink-0 place-items-center rounded-2xl border transition-all duration-500 md:size-[4.3rem] ${on ? "border-violet bg-violet text-[#120d2e] shadow-[0_0_40px_-6px_rgba(139,124,246,0.8)]" : "border-haze bg-panel text-mist"}`}><I size={24} /></span>
                  <div className="pt-1">
                    <p className="mono text-sm text-violet-soft">{String(n + 1).padStart(2, "0")}</p>
                    <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-bold leading-tight tracking-tight">{s.t}</h3>
                    <p className="mt-2 max-w-md text-mist">{s.b}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
