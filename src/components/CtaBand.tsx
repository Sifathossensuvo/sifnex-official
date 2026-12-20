import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { DownloadButton } from "./DownloadButton";
import { RemotionPlayer } from "./RemotionPlayer";

export function CtaBand() {
  const { d } = useI18n();
  return (
    <section id="get" className="section relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 size-[46rem] -translate-x-1/2 rounded-full bg-violet/20 blur-[130px]" />
      <div className="wrap relative flex flex-col items-center text-center">
        <div className="w-full max-w-4xl rounded-[2rem] border border-haze bg-panel/50 p-2 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)] md:p-3">
          <RemotionPlayer name="BrandSting" label={d.cta.filmLabel} className="!rounded-[1.4rem]" />
        </div>
        <h2 className="h2 mt-14 max-w-3xl">{d.cta.title}</h2>
        <p className="lead mt-5">{d.cta.sub}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <DownloadButton /><Link to="/download" className="btn btn-ghost btn-lg">{d.download.other}</Link>
        </div>
      </div>
    </section>
  );
}
