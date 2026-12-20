import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { ExternalLink, Folder, Key, Lock, Shield, Terminal, Window } from "./icons";
import { RemotionPlayer } from "./RemotionPlayer";

const ICONS = [Folder, Lock, Shield, Terminal, Key, Window];

export function Safety() {
  const { d } = useI18n();
  const s = d.safety;
  return (
    <section id="safety" className="section band-paper">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="h2">{s.title}</h2>
            <p className="lead mt-5">{s.intro}</p>
            <div className="mt-10 rounded-[2rem] bg-midnight p-2 shadow-[0_50px_90px_-40px_rgba(22,19,46,0.75)]">
              <RemotionPlayer name="Guard" label={s.playerLabel} className="!rounded-[1.5rem]" />
            </div>
          </div>
          <ul className="divide-y divide-ink/10">
            {s.items.map((it, n) => {
              const I = ICONS[n] ?? Shield;
              return (
                <li key={it.t} className="flex gap-5 py-7 first:pt-0">
                  <span className="mt-1 grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-violet-soft"><I size={22} /></span>
                  <div><h3 className="h3">{it.t}</h3><p className="mt-2 text-ink-dim">{it.b}</p></div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-16 rounded-3xl border border-ink/10 border-l-[5px] border-l-amber bg-white p-7 md:p-10">
          <div className="grid gap-8 md:grid-cols-[0.55fr_1.45fr]">
            <div><h3 className="h3 text-[1.6rem]">{s.limitsTitle}</h3>
              <a className="btn btn-ink mt-6" href={`${SITE.repo}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">{s.cta}<ExternalLink /></a></div>
            <ul className="grid gap-4">
              {s.limits.map((l) => <li key={l} className="flex gap-3 text-ink-dim"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber" /><span>{l}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
