import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { SITE, type Build } from "../config/site";
import { useI18n } from "../i18n";
import { startDownload } from "../lib/download";
import { Cross } from "./icons";

interface Ctx { download: (b: Build) => Promise<void>; busy: string | null }
const DownloadCtx = createContext<Ctx>({ download: async () => {}, busy: null });
export const useDownloader = () => useContext(DownloadCtx);

/** Starts real downloads, and shows a clear dialog (instead of saving a broken file) when a build isn't uploaded yet. */
export function DownloadProvider({ children }: { children: ReactNode }) {
  const { d } = useI18n();
  const [busy, setBusy] = useState<string | null>(null);
  const [missing, setMissing] = useState<Build | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const download = useCallback(async (b: Build) => {
    setBusy(b.id);
    const r = await startDownload(b);
    setBusy(null);
    if (r === "unavailable") setMissing(b);
  }, []);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    if (missing && !el.open) el.showModal();
    if (!missing && el.open) el.close();
  }, [missing]);

  return (
    <DownloadCtx.Provider value={{ download, busy }}>
      {children}
      <dialog ref={dlg} onClose={() => setMissing(null)} onClick={(e) => { if (e.target === dlg.current) setMissing(null); }}
        className="m-auto w-[min(92vw,30rem)] rounded-3xl border border-haze bg-panel p-0 text-moon shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm" aria-labelledby="dl-missing-title">
        {missing && (
          <div className="p-7">
            <div className="flex items-start justify-between gap-4">
              <h2 id="dl-missing-title" className="h3">{d.download.notReady.title}</h2>
              <button className="grid size-9 shrink-0 place-items-center rounded-full text-mist transition hover:bg-white/10 hover:text-moon" onClick={() => setMissing(null)} aria-label={d.download.notReady.close}><Cross size={18} /></button>
            </div>
            <p className="mt-3 text-mist">{d.download.notReady.body}</p>
            <p className="mono mt-4 break-all rounded-lg border border-haze bg-midnight px-3 py-2 text-mist">{missing.file}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/download#source" className="btn btn-primary" onClick={() => setMissing(null)}>{d.download.notReady.build}</Link>
              <a href={SITE.releases} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">{d.download.notReady.releases}</a>
            </div>
          </div>
        )}
      </dialog>
    </DownloadCtx.Provider>
  );
}
