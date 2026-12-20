import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { scrollToId } from "../lib/scroll";
import { DownloadButton } from "./DownloadButton";
import { RemotionPlayer } from "./RemotionPlayer";

export function Hero() {
  const { d, lang } = useI18n();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 0.95", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section id="hero" className="relative overflow-hidden pb-10 pt-[7rem] md:pt-[8rem]">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-56 size-[52rem] rounded-full bg-violet/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-52 top-[28rem] size-[40rem] rounded-full bg-amber/10 blur-[120px]" />
      <div className="wrap relative">
        <h1 className="display" style={{ fontSize: "clamp(2.7rem, 6.7vw, 6.5rem)" }} aria-label={d.hero.title.join(" ")}>
          {d.hero.title.map((line, i) => (
            <span key={`${lang}-${i}`} className="block overflow-hidden pb-[0.08em]" aria-hidden>
              <motion.span className="block" initial={reduce ? false : { y: "108%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}>{line}</motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-7 grid items-end gap-7 md:mt-9 md:grid-cols-[1.25fr_1fr]">
          <motion.p className="lead" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.55 }}>{d.hero.sub}</motion.p>
          <motion.div className="flex flex-col gap-4 md:items-end" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.68 }}>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <DownloadButton />
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => scrollToId("modes")}>{d.hero.secondary}</button>
            </div>
            <p className="text-sm text-mist">v{SITE.version} · MIT</p>
          </motion.div>
        </div>

        <div ref={stage} className="relative mx-auto mt-10 max-w-[1160px] md:mt-12">
          <div aria-hidden className="absolute -inset-x-6 -inset-y-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_45%,rgba(139,124,246,0.35),transparent_70%)] blur-2xl" />
          <motion.div style={reduce ? undefined : { scale, y: lift }} className="relative origin-top">
            <div className="rounded-[2rem] border border-haze bg-panel/60 p-2 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] md:p-3">
              <RemotionPlayer name="SessionDemo" label={d.hero.demoLabel} eager className="!rounded-[1.4rem]" />
            </div>
          </motion.div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 md:mt-16 md:grid-cols-4">
          {d.hero.facts.map((f) => (
            <div key={f.k} className="border-t border-haze pt-4">
              <dt className="font-display text-lg font-bold leading-snug">{f.k}</dt>
              <dd className="mt-1 text-sm text-mist">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
