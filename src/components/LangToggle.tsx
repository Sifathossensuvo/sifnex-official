import { useI18n, type Lang } from "../i18n";

const OPTS: { id: Lang; label: string; aria: string }[] = [{ id: "en", label: "EN", aria: "English" }, { id: "bn", label: "বাং", aria: "বাংলা" }];

export function LangToggle() {
  const { lang, setLang, d } = useI18n();
  return (
    <div role="group" aria-label={d.nav.language} className="inline-flex rounded-full border border-haze bg-white/[0.04] p-0.5">
      {OPTS.map((o) => (
        <button key={o.id} type="button" onClick={() => setLang(o.id)} aria-pressed={lang === o.id} aria-label={o.aria} lang={o.id}
          className={`h-8 min-w-11 rounded-full px-3 text-sm font-semibold transition ${lang === o.id ? "bg-violet text-[#120d2e]" : "text-mist hover:text-moon"}`}>{o.label}</button>
      ))}
    </div>
  );
}
