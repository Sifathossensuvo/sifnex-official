import { useEffect, useState } from "react";
import { BUILDS, SITE, primaryBuild, type OS } from "../config/site";
import { CodeBlock, CopyButton } from "../components/CopyButton";
import { DownloadButton, OS_ICON, useVisitor } from "../components/DownloadButton";
import { useDownloader } from "../components/DownloadProvider";
import { Download } from "../components/icons";
import { Spinner } from "../components/Spinner";
import { useI18n } from "../i18n";
import { formatSize } from "../lib/download";
import { useDocumentTitle } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";

const OSES: OS[] = ["windows", "mac", "linux"];

export default function DownloadPage() {
  const { d } = useI18n();
  const t = d.download;
  useDocumentTitle(d.meta.downloadTitle);
  const { os, arch } = useVisitor();
  const { download, busy } = useDownloader();
  const [sel, setSel] = useState<OS>("windows");
  useEffect(() => { if (os === "windows" || os === "mac" || os === "linux") setSel(os); }, [os]);
  useEffect(() => { if (location.hash === "#source") setTimeout(() => scrollToId("source"), 300); }, []);
  const info = t.os[sel];
  const recommended = os === "windows" || os === "mac" || os === "linux" ? primaryBuild(os, arch) : null;

  return (
    <div className="pb-28 pt-36">
      <div className="wrap">
        <h1 className="display text-[clamp(2.8rem,7vw,5.6rem)]">{t.title}</h1>
        <p className="lead mt-5">{t.intro}</p>
        <p className="mt-3 text-sm text-mist">{t.version} {SITE.version} · {t.released} {SITE.releaseDate}</p>

        {os === "mobile" && <p className="mt-8 rounded-2xl border border-amber/40 bg-amber/10 p-5 text-amber">{t.mobile}</p>}

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="surface p-7 md:p-9">
            {recommended && <><p className="text-sm font-semibold text-violet-soft">{t.os[recommended.os].name} · {recommended.kind}</p>
              <p className="mono mt-2 break-all text-mist">{recommended.file}</p>
              <div className="mt-6"><DownloadButton /></div></>}
            {!recommended && <p className="text-mist">{t.other}</p>}
            {!SITE.signed && <p className="mt-6 text-sm leading-relaxed text-mist">{t.unsigned}</p>}
          </div>
          <div className="surface p-7 md:p-9">
            <div role="tablist" aria-label={t.install} className="flex gap-1 rounded-xl border border-haze bg-midnight/60 p-1">
              {OSES.map((o) => { const I = OS_ICON[o]; return (
                <button key={o} role="tab" aria-selected={sel === o} aria-controls="os-panel" onClick={() => setSel(o)}
                  className={`flex h-10 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition ${sel === o ? "bg-violet text-[#120d2e]" : "text-mist hover:text-moon"}`}><I size={16} />{t.os[o].name}</button>); })}
            </div>
            <div id="os-panel" role="tabpanel" className="mt-6">
              <h2 className="h3">{t.install}</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-mist marker:text-violet-soft">{info.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <p className="mt-5 text-sm text-mist"><span className="font-semibold text-moon">{t.requirements}:</span> {info.req}</p>
            </div>
          </div>
        </div>

        <h2 className="h2 mt-20 text-[clamp(1.8rem,4vw,2.8rem)]">{t.other}</h2>
        <ul className="mt-8 divide-y divide-haze border-y border-haze">
          {BUILDS.map((b) => { const I = OS_ICON[b.os]; return (
            <li key={b.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
              <span className="flex min-w-[10rem] items-center gap-3 font-display text-lg font-bold"><I size={20} className="text-violet-soft" />{t.os[b.os].name}<span className="chip">{b.kind}</span></span>
              <span className="mono min-w-0 flex-1 break-all text-mist">{b.file}</span>
              <span className="w-16 text-sm text-mist">{formatSize(b.sizeMB)}</span>
              <button type="button" className="btn btn-ghost" onClick={() => void download(b)} disabled={busy === b.id}>{busy === b.id ? <Spinner /> : <Download size={18} />}{t.cta}</button>
            </li>); })}
        </ul>

        <h2 className="h2 mt-20 text-[clamp(1.8rem,4vw,2.8rem)]">{t.verify}</h2>
        <p className="mt-3 text-mist">{t.verifyBody}</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div><p className="mb-2 text-sm font-semibold">{info.name}</p><CodeBlock code={info.verifyCmd} /></div>
          <ul className="space-y-3">
            {BUILDS.filter((b) => b.os === sel).map((b) => (
              <li key={b.id} className="rounded-2xl border border-haze p-4"><p className="mono break-all text-sm">{b.file}</p>
                {b.sha256 ? <div className="mt-2 flex items-center gap-3"><code className="mono break-all text-xs text-mist">{b.sha256}</code><CopyButton text={b.sha256} /></div> : <p className="mt-2 text-sm text-mist">{t.noChecksum}</p>}</li>
            ))}
          </ul>
        </div>

        <h2 id="source" className="h2 mt-20 scroll-mt-28 text-[clamp(1.8rem,4vw,2.8rem)]">{t.fromSource}</h2>
        <p className="mt-3 text-mist">{t.sourceIntro}</p>
        <div className="mt-6 max-w-3xl space-y-4">
          <CodeBlock code={`git clone ${SITE.repo}.git\ncd sifnex\nnpm ci\nnpm run dev`} />
          <CodeBlock code={"npm run dist   # builds an installer for your current system into release/"} />
        </div>
      </div>
    </div>
  );
}
