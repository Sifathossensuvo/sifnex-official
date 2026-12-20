import { useState } from "react";
import { useI18n } from "../i18n";
import { Chevron } from "./icons";

export function Faq() {
  const { d } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section pt-0">
      <div className="wrap grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <h2 className="h2 lg:sticky lg:top-28 lg:self-start">{d.faq.title}</h2>
        <div className="divide-y divide-haze border-y border-haze">
          {d.faq.items.map((it, n) => {
            const isOpen = open === n;
            return (
              <div key={it.q}>
                <h3>
                  <button type="button" id={`faq-q-${n}`} aria-expanded={isOpen} aria-controls={`faq-a-${n}`} onClick={() => setOpen(isOpen ? null : n)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.15rem,2vw,1.5rem)] font-bold leading-snug tracking-tight transition-colors hover:text-violet-soft">
                    {it.q}<Chevron className={`shrink-0 text-violet-soft transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`faq-a-${n}`} role="region" aria-labelledby={`faq-q-${n}`} className="grid transition-[grid-template-rows] duration-300 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden"><p className="max-w-2xl pb-7 text-mist">{it.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
