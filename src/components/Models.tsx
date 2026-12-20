import { useI18n } from "../i18n";
import { Check } from "./icons";
import { RemotionPlayer } from "./RemotionPlayer";

export function Models() {
  const { d } = useI18n();
  const m = d.models;
  return (
    <section id="models" className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <div className="rounded-[2rem] border border-haze bg-panel/50 p-2 md:p-3">
            <RemotionPlayer name="ModelSwitch" label={m.playerLabel} className="!rounded-[1.4rem]" />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="h2">{m.title}</h2>
          <p className="lead mt-5">{m.intro}</p>
          <ul className="mt-9 divide-y divide-haze border-y border-haze">
            {m.items.map((it) => (
              <li key={it.name} className="flex items-center justify-between gap-4 py-3.5">
                <span className="font-display text-xl font-bold">{it.name}</span><span className="chip">{it.kind}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 flex gap-3 text-moon/90"><Check size={20} className="mt-1 shrink-0 text-mint" /><span>{m.honest}</span></p>
          <p className="mt-3 pl-8 text-sm text-mist">{m.note}</p>
        </div>
      </div>
    </section>
  );
}
