import { useState } from "react";
import { useI18n } from "../i18n";
import { Check, Copy } from "./icons";

export function CopyButton({ text, className = "" }: { text: string; className?: string }) {
  const { d } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <button type="button" className={`inline-flex h-8 items-center gap-1.5 rounded-lg border border-haze px-2.5 text-xs font-semibold text-mist transition hover:border-violet/50 hover:text-moon ${className}`}
      onClick={() => { void navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); }); }}>
      {done ? <Check size={14} className="text-mint" /> : <Copy size={14} />}{done ? d.download.copied : d.download.copy}
    </button>
  );
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative rounded-2xl border border-haze bg-midnight">
      <pre className="mono overflow-x-auto p-5 pr-24 leading-7 text-moon/90"><code>{code}</code></pre>
      <CopyButton text={code} className="absolute right-3 top-3" />
    </div>
  );
}
