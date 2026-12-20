import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { useDocumentTitle } from "../lib/hooks";

const RELEASES = [{
  v: "0.1.0", date: SITE.releaseDate,
  sections: [
    { h: "Fixed", items: ["`npm run dev` no longer fails with “Electron uninstall”: the Electron binary is now downloaded automatically after install and before dev or build.", "The Windows installer and portable builds now have different file names, so one no longer overwrites the other.", "The Ollama model list now shows which models support tools and images."] },
    { h: "Added", items: ["Desktop app for Windows, macOS and Linux.", "Providers: OpenAI, Anthropic, Google Gemini, OpenRouter, Ollama and custom OpenAI-compatible endpoints, with streaming, tool calling and per-model capability checks.", "Agent engine with Ask, Plan, Agent and Auto modes, approvals, step limits and cancellation.", "17 built-in tools for files, terminal, project and Git, confined to the project folder.", "MCP (stdio) support with per-call approval.", "Change tracking with diffs and revert that survives restarts.", "File explorer, code editor, Git panel, image attachments and SIFNEX.md project instructions.", "Local conversation history with Markdown and JSON export; settings import and export without credentials.", "API keys stored in the OS credential store; hardened, sandboxed interface with validated IPC."] },
  ],
}];

const inline = (s: string) => s.split(/(`[^`]+`)/).map((p, i) => (p.startsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : p));

export default function ChangelogPage() {
  const { d } = useI18n();
  useDocumentTitle(d.meta.changelogTitle);
  return (
    <div className="pb-28 pt-36">
      <div className="wrap max-w-4xl">
        <h1 className="display text-[clamp(2.8rem,7vw,5.6rem)]">{d.changelog.title}</h1>
        <p className="lead mt-5">{d.changelog.intro}</p>
        {RELEASES.map((r) => (
          <article key={r.v} className="prose-doc mt-14 border-t border-haze pt-10">
            <div className="flex items-baseline gap-4"><h2 className="!m-0 !text-4xl">{r.v}</h2><span className="text-mist">{r.date}</span></div>
            {r.sections.map((s) => <section key={s.h}><h3>{s.h}</h3><ul>{s.items.map((i) => <li key={i}>{inline(i)}</li>)}</ul></section>)}
          </article>
        ))}
      </div>
    </div>
  );
}
