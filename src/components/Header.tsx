import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { DownloadButton } from "./DownloadButton";
import { Github, LogoMark, Menu, Cross } from "./icons";
import { LangToggle } from "./LangToggle";

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`flex items-center gap-3 ${className}`}><LogoMark size={34} /><span className="font-display text-[1.05rem] font-extrabold tracking-[0.22em]">SIFNEX</span></span>;
}

export function Header() {
  const { d } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const links = [
    { to: { pathname: "/", hash: "#modes" }, label: d.nav.modes }, { to: { pathname: "/", hash: "#safety" }, label: d.nav.safety },
    { to: { pathname: "/", hash: "#models" }, label: d.nav.models }, { to: { pathname: "/", hash: "#how" }, label: d.nav.how },
    { to: { pathname: "/docs" }, label: d.nav.docs },
  ];

  useEffect(() => { const on = () => setScrolled(window.scrollY > 24); on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  useEffect(() => { setOpen(false); }, [loc.pathname, loc.hash]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <>
      <a href="#main" className="skip">{d.nav.skip}</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-haze bg-midnight/75 backdrop-blur-xl" : "border-b border-transparent"}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link to="/" aria-label="SIFNEX" className="rounded-lg"><Wordmark /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => <Link key={l.label} to={l.to} className="rounded-lg px-3.5 py-2 text-[0.95rem] font-medium text-mist transition hover:bg-white/[0.06] hover:text-moon">{l.label}</Link>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={SITE.repo} target="_blank" rel="noopener noreferrer" className="hidden size-10 place-items-center rounded-full text-mist transition hover:bg-white/[0.07] hover:text-moon sm:grid" aria-label={d.nav.github}><Github size={21} /></a>
            <span className="hidden md:block"><LangToggle /></span>
            <span className="hidden sm:block"><DownloadButton size="md" /></span>
            <button type="button" className="grid size-11 place-items-center rounded-xl border border-haze text-moon lg:hidden" onClick={() => setOpen(true)} aria-label={d.nav.menu} aria-expanded={open}><Menu /></button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] overflow-y-auto bg-midnight/95 backdrop-blur-2xl lg:hidden" role="dialog" aria-modal="true" aria-label={d.nav.menu}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="wrap flex min-h-full flex-col pb-10">
              <div className="flex h-[4.5rem] items-center justify-between"><Wordmark />
                <button type="button" className="grid size-11 place-items-center rounded-xl border border-haze" onClick={() => setOpen(false)} aria-label={d.nav.close}><Cross /></button></div>
              <nav className="mt-6 flex flex-col" aria-label="Mobile">
                {links.map((l, i) => (
                  <motion.div key={l.label} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                    <Link to={l.to} className="block border-b border-haze py-4 font-display text-3xl font-bold tracking-tight">{l.label}</Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-5 pt-10"><DownloadButton className="w-full" /><div className="flex items-center justify-between"><LangToggle />
                <a href={SITE.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mist"><Github /> {d.nav.github}</a></div></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
