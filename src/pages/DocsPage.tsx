import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { CodeBlock } from "../components/CopyButton";
import { SITE } from "../config/site";
import { useI18n } from "../i18n";
import { useDocumentTitle } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";

const TOOLS = ["list_files", "read_file", "search_files", "create_file", "edit_file", "delete_file", "rename_file", "execute_command", "inspect_command_output", "get_project_structure", "detect_framework", "inspect_package_json", "inspect_git_status", "git_status", "git_diff", "git_log", "git_commit"];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  { id: "start", title: "Getting started", body: (<>
    <p>SIFNEX is a desktop app. Download it from the <Link to="/download">download page</Link>, install it, and open it. Then:</p>
    <ol><li>Open <strong>Settings</strong> (<code>Ctrl</code>/<code>⌘</code> + <code>,</code>) → <strong>Providers</strong> → <strong>Add provider</strong>, paste your key and press <strong>Save &amp; test connection</strong>.</li>
      <li>Open a project folder, or create a new one.</li><li>Pick a model in the model selector and a mode under the message box, then describe what you want.</li></ol>
    <p>Try it on a small test folder first, not your most important project.</p></>) },
  { id: "models", title: "Connect a model", body: (<>
    <table><thead><tr><th>Provider</th><th>Needs a key</th><th>Notes</th></tr></thead><tbody>
      <tr><td>OpenAI</td><td>Yes</td><td>Paid API, billed by OpenAI.</td></tr><tr><td>Anthropic</td><td>Yes</td><td>Paid API, billed by Anthropic.</td></tr>
      <tr><td>Google Gemini</td><td>Yes</td><td>A free tier with limits is available; check current terms.</td></tr>
      <tr><td>OpenRouter</td><td>Yes</td><td>Many models behind one key, some offered at no charge with limits.</td></tr>
      <tr><td>Ollama</td><td>No</td><td>Runs models on your own computer. Free. Install from ollama.com.</td></tr>
      <tr><td>Custom endpoint</td><td>Optional</td><td>Any OpenAI-compatible API: LM Studio, vLLM, llama.cpp, Groq, Together, DeepSeek and more.</td></tr></tbody></table>
    <h3>Tool support</h3>
    <p>Agent and Plan modes need a model with tool (function) calling. SIFNEX reads this from the provider where it can and shows a <code>tools</code> badge in the model selector. For custom endpoints it only enables tools if <em>you</em> switch the option on. It never sends tools to a model that cannot use them.</p></>) },
  { id: "modes", title: "Agent modes", body: (<>
    <table><thead><tr><th>Mode</th><th>What it does</th></tr></thead><tbody>
      <tr><td><strong>Ask</strong></td><td>Read-only. Answers questions and explains code. Cannot change anything.</td></tr>
      <tr><td><strong>Plan</strong></td><td>Reads your code and writes a plan. Approving the plan switches to Agent mode to carry it out.</td></tr>
      <tr><td><strong>Agent</strong></td><td>Edits files, runs commands, uses Git. Each action asks for your approval.</td></tr>
      <tr><td><strong>Auto</strong></td><td>Skips the prompt only for what you allowed in Settings: file edits and exactly-listed commands. Deleting, overwriting, chained commands and MCP tools still ask.</td></tr></tbody></table></>) },
  { id: "tools", title: "Built-in tools", body: (<>
    <p>All file operations are confined to the open project folder.</p>
    <ul className="grid gap-x-8 sm:grid-cols-2">{TOOLS.map((t) => <li key={t}><code>{t}</code></li>)}</ul></>) },
  { id: "approvals", title: "Approvals and revert", body: (<>
    <p>Before a change, SIFNEX shows an approval card with a diff (for files) or the exact command. Use <code>Ctrl</code>/<code>⌘</code>+<code>Enter</code> to approve or <code>Esc</code> to deny. Deleting and overwriting always ask.</p>
    <p>After a task, the <strong>Changes</strong> panel lists every file the agent changed. Revert one file or all of them. This is saved, so it works after a restart. Changes made by commands (for example <code>npm install</code>) are not tracked and cannot be reverted by SIFNEX.</p></>) },
  { id: "mcp", title: "MCP servers", body: (<>
    <p>Add Model Context Protocol servers (local programs, stdio) under <strong>Settings → MCP</strong>. Give a command and arguments, for example <code>npx</code> with <code>-y</code> and a server package. Your operating system shows a confirmation with the exact command before SIFNEX starts it. Environment variable values are stored in the credential store. MCP tools appear only in Agent and Auto modes, and every call asks first.</p></>) },
  { id: "instructions", title: "SIFNEX.md", body: (<>
    <p>Put a <code>SIFNEX.md</code> file in your project root to teach the agent your conventions. It is read at the start of every request. Open it from the <strong>Files</strong> tab; a starter template is created if the file does not exist.</p>
    <CodeBlock code={"# Project rules\n\n- Use TypeScript strict mode.\n- Tests: npm test\n- Never edit files in legacy/."} />
    <p>Project instructions cannot override approvals or modes. Review this file in repositories you do not trust.</p></>) },
  { id: "shortcuts", title: "Keyboard shortcuts", body: (
    <table><tbody>{[["Ctrl/⌘ N", "New conversation"], ["Ctrl/⌘ ,", "Open settings"], ["Ctrl/⌘ B", "Toggle the side panel"], ["Ctrl/⌘ L", "Focus the message box"], ["Enter / Shift+Enter", "Send / new line"], ["Shift+Tab", "Switch mode (in the message box)"], ["Esc", "Stop the agent, or deny an approval"], ["Ctrl/⌘ Enter", "Approve a pending action"], ["Ctrl/⌘ S", "Save the file in the editor"]].map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td>{v}</td></tr>)}</tbody></table>) },
  { id: "security", title: "Security", body: (<>
    <p>Files are confined to the project folder, secrets files are off limits to the agent, commands run with a stripped environment, a timeout and an output cap, API keys live in your OS credential store, and the interface is sandboxed. Read the full model, including its limits, in the <a href={`${SITE.repo}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">security policy</a>.</p>
    <p>Approval is your main safeguard: read commands before approving them.</p></>) },
  { id: "build", title: "Build from source", body: (<>
    <p>You need Node.js 22.13 or newer.</p>
    <CodeBlock code={`git clone ${SITE.repo}.git\ncd sifnex\nnpm ci\nnpm run dev       # run in development\nnpm run dist      # build an installer for your system`} /></>) },
  { id: "troubleshooting", title: "Troubleshooting", body: (<>
    <h3>“Electron uninstall” when running npm run dev</h3>
    <p>The Electron binary was not downloaded. Run <code>node scripts/ensure-electron.mjs</code>. If GitHub is slow or blocked, set <code>ELECTRON_MIRROR</code> to a mirror first, then run it again.</p>
    <h3>“Model does not support tool calling”</h3><p>Choose a model with a <code>tools</code> badge, or switch to Ask mode.</p>
    <h3>It asks for my API key after every restart</h3><p>Your OS credential store is not available (some Linux setups), so keys are kept in memory only and never written to disk.</p>
    <h3>Windows or macOS warns about an unknown publisher</h3><p>The build is not code-signed yet. Download only from the official site or GitHub releases, and verify the checksum.</p></>) },
];

export default function DocsPage() {
  const { d } = useI18n();
  useDocumentTitle(d.meta.docsTitle);
  const [active, setActive] = useState(SECTIONS[0]!.id);

  useEffect(() => {
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setActive(v.target.id); }, { rootMargin: "-20% 0px -70% 0px" });
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="pb-28 pt-36">
      <div className="wrap">
        <h1 className="display text-[clamp(2.8rem,7vw,5.6rem)]">{d.docs.title}</h1>
        <p className="lead mt-5">{d.docs.intro}</p>
        <p className="mt-4 text-sm text-mist" lang="bn">{d.docs.bnNote}</p>
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={d.docs.toc} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-semibold text-mist">{d.docs.toc}</p>
            <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {SECTIONS.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); scrollToId(s.id); history.replaceState(null, "", `#${s.id}`); }}
                  className={`block whitespace-nowrap rounded-lg px-3 py-1.5 text-[0.93rem] transition ${active === s.id ? "bg-violet/15 font-semibold text-violet-soft" : "text-mist hover:text-moon"}`}>{s.title}</a></li>
              ))}
            </ul>
          </nav>
          <article className="prose-doc min-w-0">
            {SECTIONS.map((s) => <section key={s.id}><h2 id={s.id}>{s.title}</h2>{s.body}</section>)}
          </article>
        </div>
      </div>
    </div>
  );
}
