import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { Github } from "./icons";
import { LangToggle } from "./LangToggle";
import { Wordmark } from "./Header";

export function Footer() {
  const { d } = useI18n();
  const f = d.footer;
  const col = "flex flex-col gap-2.5 text-[0.95rem] text-mist [&_a]:transition [&_a:hover]:text-moon";
  return (
    <footer className="border-t border-haze bg-dusk/60">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-mist">{f.tag}</p>
          <div className="mt-6"><LangToggle /></div>
        </div>
        <div><h2 className="h3 mb-4 text-base">{f.product}</h2>
          <nav className={col} aria-label={f.product}>
            <Link to={{ pathname: "/", hash: "#modes" }}>{f.links.features}</Link><Link to={{ pathname: "/", hash: "#safety" }}>{f.links.safety}</Link>
            <Link to={{ pathname: "/", hash: "#models" }}>{f.links.models}</Link><Link to="/download">{f.links.download}</Link>
          </nav></div>
        <div><h2 className="h3 mb-4 text-base">{f.resources}</h2>
          <nav className={col} aria-label={f.resources}>
            <Link to="/docs">{f.links.docs}</Link><Link to="/changelog">{f.links.changelog}</Link>
            <a href={`${SITE.repo}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">{f.links.security}</a>
            <a href={SITE.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><Github size={16} />{f.links.github}</a>
            <a href={`${SITE.repo}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">{f.links.license}</a>
          </nav></div>
      </div>
      <div className="hairline" />
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-7 text-sm text-mist">
        <p>© 2026 {SITE.creator}. {f.legal}</p>
        <a href="#main" className="transition hover:text-moon">{f.top}</a>
      </div>
    </footer>
  );
}
