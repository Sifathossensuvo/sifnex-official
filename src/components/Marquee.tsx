import { useI18n } from "../i18n";

export function Marquee() {
  const { d } = useI18n();
  const m = d.marquee;
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {m.items.map((name) => (
        <li key={name} className="flex items-center">
          <span className="whitespace-nowrap px-7 font-display text-[clamp(1.7rem,3.4vw,2.9rem)] font-bold tracking-tight text-mist/60 transition-colors hover:text-moon">{name}</span>
          <span aria-hidden className="size-2 rotate-45 bg-violet/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={m.lead} className="border-y border-haze bg-dusk/50 py-9">
      <div className="wrap mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-display text-lg font-bold">{m.lead}</p>
        <p className="text-sm text-mist">{m.note}</p>
      </div>
      <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}
