import { motion } from "framer-motion";
import { useState } from "react";
import { useI18n } from "../i18n";
import { Branch, Check, Undo } from "./icons";

const card = "surface group relative flex flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 md:p-8";

function Head({ t, b }: { t: string; b: string }) { return <div><h3 className="h3 text-[1.45rem]">{t}</h3><p className="mt-2.5 max-w-md text-mist">{b}</p></div>; }

/** Interactive: files can be reverted one at a time, like the real app. */
function RevertDemo() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const rows = [{ f: "ThemeToggle.tsx", s: "created" }, { f: "Settings.tsx", s: "modified" }, { f: "theme.css", s: "modified" }];
  return (
    <ul className="mt-7 space-y-2">
      {rows.map((r) => (
        <li key={r.f} className="flex items-center gap-3 rounded-xl border border-haze bg-midnight/70 px-4 py-3">
          <span className="mono min-w-0 flex-1 truncate">{r.f}</span>
          <span className={`chip ${done[r.f] ? "" : r.s === "created" ? "!border-mint/40 !text-mint" : "!border-violet/40 !text-violet-soft"}`}>{done[r.f] ? "restored" : r.s}</span>
          <button type="button" disabled={!!done[r.f]} onClick={() => setDone((p) => ({ ...p, [r.f]: true }))} className="grid size-9 place-items-center rounded-lg border border-haze text-mist transition hover:border-violet/50 hover:text-moon disabled:opacity-40" aria-label={`Revert ${r.f}`}>
            {done[r.f] ? <Check size={16} /> : <Undo size={16} />}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Features() {
  const { d } = useI18n();
  const f = d.features;
  const it = (id: string) => f.items.find((x) => x.id === id)!;
  return (
    <section id="features" className="section">
      <div className="wrap">
        <h2 className="h2 max-w-3xl">{f.title}</h2>
        <div className="mt-14 grid gap-4 md:grid-cols-12 md:gap-5">
          <article className={`${card} md:col-span-7`}>
            <Head t={it("diff").t} b={it("diff").b} />
            <div className="mt-7 overflow-hidden rounded-2xl border border-haze"><img src="/screenshots/approval.webp" alt="" loading="lazy" width={1500} height={938} className="h-[17rem] w-full object-cover object-[50%_58%] transition-transform duration-700 group-hover:scale-[1.03]" /></div>
          </article>
          <article className={`${card} md:col-span-5`}><Head t={it("revert").t} b={it("revert").b} /><RevertDemo /></article>

          <article className={`${card} md:col-span-5`}>
            <Head t={it("editor").t} b={it("editor").b} />
            <div className="mt-7 overflow-hidden rounded-2xl border border-haze"><img src="/screenshots/editor.webp" alt="" loading="lazy" width={1500} height={938} className="h-52 w-full object-cover object-[0%_0%] transition-transform duration-700 group-hover:scale-[1.04]" /></div>
          </article>
          <article className={`${card} md:col-span-7`}>
            <Head t={it("md").t} b={it("md").b} />
            <pre className="mono mt-7 overflow-x-auto rounded-2xl border border-haze bg-midnight/80 p-5 leading-7 text-moon/90">
              {f.mdSample.map((l, n) => <div key={n}><span className="mr-5 select-none text-mist/40">{n + 1}</span>{l || " "}</div>)}
            </pre>
          </article>

          <article className={`${card} md:col-span-4`}>
            <Head t={it("git").t} b={it("git").b} />
            <div className="mono mt-7 space-y-2 rounded-2xl border border-haze bg-midnight/80 p-4">
              <div className="flex items-center gap-2 text-moon"><Branch size={16} className="text-violet-soft" />main <span className="chip ml-auto !border-amber/40 !text-amber">3 changed</span></div>
              <div className="rounded bg-mint/10 px-2 text-mint">+ export function ThemeToggle()</div>
              <div className="rounded bg-coral/10 px-2 text-coral">- const theme = "light";</div>
            </div>
          </article>
          <article className={`${card} md:col-span-4`}>
            <Head t={it("mcp").t} b={it("mcp").b} />
            <div className="mt-7 flex flex-wrap gap-2">
              {["filesystem", "database", "search", "issues"].map((t) => <span key={t} className="mono rounded-lg border border-haze bg-midnight/80 px-3 py-1.5 text-moon/90">{t}</span>)}
              <span className="chip !border-amber/40 !text-amber">asks first</span>
            </div>
          </article>
          <article className={`${card} md:col-span-4`}>
            <Head t={it("sessions").t} b={it("sessions").b} />
            <div className="mt-7 space-y-3">
              {[["Fix failing tests", 78, "0s"], ["Write the docs", 46, "-1.3s"], ["Refactor auth", 22, "-2.1s"]].map(([n, w, dl]) => (
                <div key={String(n)}><div className="mb-1 flex justify-between text-sm text-mist"><span>{n}</span><span className="mono">{w}%</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-violet" initial={{ width: 0 }} whileInView={{ width: `${w}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: Math.abs(parseFloat(String(dl))) * 0.15 }} /></div></div>
              ))}
            </div>
          </article>

          <article className={`${card} md:col-span-12 md:flex-row md:items-center md:justify-between md:gap-10`}>
            <Head t={it("history").t} b={it("history").b} />
            <div className="mt-6 flex flex-wrap items-center gap-2 md:mt-0 md:justify-end">
              {["Add dark mode", "Fix login bug", "Explain billing"].map((t) => <span key={t} className="rounded-xl border border-haze bg-midnight/80 px-4 py-2.5 text-sm text-moon/90">{t}</span>)}
              <span className="chip">Markdown</span><span className="chip">JSON</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
