import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { primaryBuild, type OS } from "../config/site";
import { useI18n } from "../i18n";
import { detectMacArch, detectOS, type Platform } from "../lib/os";
import { useDownloader } from "./DownloadProvider";
import { Apple, Download, Linux, Windows } from "./icons";
import { Spinner } from "./Spinner";

export const OS_ICON: Record<OS, typeof Windows> = { windows: Windows, mac: Apple, linux: Linux };

export function useVisitor() {
  const [os, setOs] = useState<Platform>("unknown");
  const [arch, setArch] = useState<"arm64" | "x64" | "unknown">("unknown");
  useEffect(() => {
    const p = detectOS();
    setOs(p);
    if (p === "mac") void detectMacArch().then(setArch);
  }, []);
  return { os, arch };
}

/** The main call to action: picks the right installer for the visitor's computer. */
export function DownloadButton({ size = "lg", className = "" }: { size?: "md" | "lg"; className?: string }) {
  const { d } = useI18n();
  const { os, arch } = useVisitor();
  const { download, busy } = useDownloader();
  const cls = `btn btn-primary ${size === "lg" ? "btn-lg" : ""} ${className}`;

  if (os === "windows" || os === "mac" || os === "linux") {
    const b = primaryBuild(os, arch);
    const Icon = OS_ICON[os];
    return (
      <button type="button" className={cls} onClick={() => void download(b)} disabled={busy === b.id} aria-busy={busy === b.id}>
        {busy === b.id ? <Spinner /> : <Icon size={20} />}
        <span>{d.download.for} {d.download.os[os].name}</span>
      </button>
    );
  }
  return <Link to="/download" className={cls}><Download size={20} /><span>{d.download.cta}</span></Link>;
}
