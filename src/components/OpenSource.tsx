import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { ExternalLink, Github } from "./icons";

export function OpenSource() {
  const { d } = useI18n();
  const o = d.openSource;
  return (
    <section className="pb-24 md:pb-32">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2rem] border border-haze bg-gradient-to-br from-panel to-dusk p-8 md:p-14">
          <div aria-hidden className="absolute -right-20 -top-24 size-80 rounded-full bg-violet/25 blur-[90px]" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
            <div><h2 className="h2 text-[clamp(1.9rem,4vw,3.2rem)]">{o.title}</h2><p className="lead mt-4">{o.body}</p><p className="mt-6 font-display text-lg font-bold">{o.by}</p></div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a className="btn btn-primary btn-lg" href={SITE.repo} target="_blank" rel="noopener noreferrer"><Github size={20} />{o.cta}</a>
              <a className="btn btn-ghost btn-lg" href={`${SITE.repo}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noopener noreferrer">{o.cta2}<ExternalLink /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
