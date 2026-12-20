import { animate } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { useInView, usePrefersReducedMotion } from "../lib/hooks";
import { ExternalLink } from "./icons";

function Counter({ n, suffix }: { n: number; suffix: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>("0px", 0.6);
  const reduced = usePrefersReducedMotion();
  const [v, setV] = useState(reduced ? n : 0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) { setV(n); return; }
    const c = animate(0, n, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, n, reduced]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export function Stats() {
  const { d } = useI18n();
  const s = d.stats;
  return (
    <section id="dev" className="section">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
        <div>
          <h2 className="h2">{s.title}</h2>
          <p className="lead mt-5">{s.intro}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9">
            {s.items.map((it) => (
              <div key={it.l} className="border-t border-haze pt-4">
                <dt className="sr-only">{it.l}</dt>
                <dd><span className="block font-display text-[clamp(3rem,6vw,4.6rem)] font-extrabold leading-none tracking-tight"><Counter n={it.n} suffix={it.s} /></span><span className="mt-2 block text-mist">{it.l}</span></dd>
              </div>
            ))}
          </dl>
          <a className="btn btn-ghost mt-10" href={`${SITE.repo}/blob/main/docs/ARCHITECTURE.md`} target="_blank" rel="noopener noreferrer">{s.cta}<ExternalLink /></a>
        </div>
        <ol className="relative grid gap-3" aria-label={s.title}>
          {s.layers.map((l, n) => (
            <li key={l.t} className="relative">
              <div className="surface flex items-center justify-between gap-4 px-6 py-5 md:px-7 md:py-6">
                <div><p className="font-display text-xl font-bold md:text-2xl">{l.t}</p><p className="mt-0.5 text-sm text-mist">{l.s}</p></div>
                <span className="mono text-sm text-violet-soft">0{n + 1}</span>
              </div>
              {n < s.layers.length - 1 && (
                <span aria-hidden className="relative mx-auto my-0 block h-5 w-px bg-haze"><span className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-violet" style={{ animation: `flow 2.4s ${n * 0.5}s ease-in-out infinite` }} /></span>
              )}
            </li>
          ))}
        </ol>
      </div>
      <style>{`@keyframes flow { 0% { top: -4px; opacity: 0; } 25% { opacity: 1; } 100% { top: 20px; opacity: 0; } }`}</style>
    </section>
  );
}
