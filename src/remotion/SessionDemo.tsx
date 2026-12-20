import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Entrance, Scene, Typewriter, WordReveal, camera, ramp, useBreathe, useFloat, useSec, useSpring } from "./kit";
import { AppWindow, ApprovalCard, Cursor, Diff, Logo, Pill, ToolRow, along, mono, type DiffLine } from "./ui";
import { theme } from "./theme";

const C = theme.colors;
export const sessionDemoMeta = { id: "SessionDemo", width: 1920, height: 1080, fps: 30, durationInFrames: 600 } as const;

// Story timeline, in seconds. Every frame number derives from fps via sec().
const T = {
  typeStart: 0.5, send: 2.7, tool1: 3.2, tool2: 3.75, text: 5.0,
  ap1: 6.6, ap1Diff: 7.2, cursorIn: 8.4, click1: 10.0,
  ap2: 11.2, ap2Diff: 11.6, click2: 12.7,
  ap3: 13.1, click3: 14.1,
  text2: 14.8, done: 15.7, end: 20,
};
// Vertical layout of the chat column (px, inside the scrolling column).
const Y = { user: 24, tool1: 102, tool2: 164, text: 226, ap1: 304, ap2: 650, ap3: 916, text2: 1160, done: 1240 };

const ap1Diff: DiffLine[] = [
  { k: "+", text: "export function ThemeToggle() {" },
  { k: "+", text: "  const [dark, setDark] = useTheme();" },
  { k: "+", text: "  return <Switch checked={dark} onChange={setDark} />;" },
  { k: "+", text: "}" },
];
const ap2Diff: DiffLine[] = [
  { k: "+", text: "import { ThemeToggle } from '../components/ThemeToggle';" },
  { k: " ", text: "  <Section title=\"Appearance\">" },
  { k: "+", text: "    <ThemeToggle />" },
];

const Sidebar: React.FC<{ chatAt: number; running: boolean }> = ({ chatAt, running }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, chatAt, chatAt + 12);
  return (
    <div style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, height: 46 }}><Logo size={34} /><span style={{ fontFamily: theme.fonts.display, fontWeight: 800, letterSpacing: "0.2em", fontSize: 22 }}>SIFNEX</span></div>
      <div style={{ marginTop: 22, height: 48, borderRadius: 12, background: C.primary, color: "#120d2e", fontWeight: 700, fontSize: 20, display: "flex", alignItems: "center", paddingLeft: 18 }}>+&nbsp; New conversation</div>
      <div style={{ marginTop: 28, fontSize: 16, color: C.textDim, fontWeight: 600 }}>Projects</div>
      <div style={{ marginTop: 10, height: 42, borderRadius: 10, background: `${C.primary}1a`, display: "flex", alignItems: "center", gap: 12, paddingLeft: 14, fontSize: 20 }}><span style={{ width: 8, height: 8, borderRadius: 4, background: C.primary }} />my-app</div>
      <div style={{ marginTop: 28, fontSize: 16, color: C.textDim, fontWeight: 600 }}>Conversations</div>
      <div style={{ marginTop: 10, minHeight: 64, borderRadius: 10, background: "rgba(255,255,255,0.06)", padding: "9px 14px", opacity: p }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 19 }}>Add a dark mode toggle…{running && <span style={{ width: 9, height: 9, borderRadius: 5, background: C.primary, opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 8)) }} />}</div>
        <div style={{ fontSize: 15, color: C.textDim, marginTop: 2 }}>agent · just now</div>
      </div>
    </div>
  );
};

const Changes: React.FC<{ rows: { at: number; path: string; status: "created" | "modified" }[] }> = ({ rows }) => {
  const frame = useCurrentFrame();
  const sec = useSec();
  const n = rows.filter((r) => frame >= sec(r.at)).length;
  return (
    <div style={{ padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, height: 46, fontSize: 21, fontWeight: 700 }}>Changes{n > 0 && <span style={{ minWidth: 28, height: 28, borderRadius: 14, background: C.primary, color: "#120d2e", display: "grid", placeItems: "center", fontSize: 17, padding: "0 8px" }}>{n}</span>}</div>
      {n === 0 && <div style={{ marginTop: 14, fontSize: 18, lineHeight: 1.5, color: C.textDim }}>Nothing changed yet. Every edit appears here with a diff, and you can revert it.</div>}
      <div style={{ marginTop: 14, display: "grid", gap: 10 }}>
        {rows.map((r) => frame >= sec(r.at) - 2 && (
          <Entrance key={r.path} delay={sec(r.at)} rise={20}>
            <div style={{ borderRadius: 12, border: `1px solid ${C.line}`, background: C.panel, padding: "12px 14px" }}>
              <div style={{ ...mono, fontSize: 19, whiteSpace: "nowrap" }}>{r.path.split("/").pop()}</div>
              <div style={{ ...mono, fontSize: 15, color: C.textDim, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.path.split("/").slice(0, -1).join("/")}</div>
              <div style={{ marginTop: 8 }}><Pill color={r.status === "created" ? C.applied : C.primary} size={15}>{r.status}</Pill></div>
            </div>
          </Entrance>
        ))}
      </div>
    </div>
  );
};

export const SessionDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sec = useSec();
  const f = (k: keyof typeof T) => sec(T[k]);

  const win = useSpring(0, theme.spring.smooth);
  const exit = ramp(frame, durationInFrames - 12, durationInFrames - 2, 0, 1, theme.ease.in);
  const breathe = useBreathe(0.006, 40);
  const bob = useFloat(3, 46);

  // Camera: push into each approval, pull back after the click, slow settle at the end.
  const cam = camera(frame, [
    { f: 0, s: 1, x: 0, y: 0 }, { f: f("ap1"), s: 1, x: 0, y: 0 }, { f: f("ap1") + sec(1.1), s: 1.16, x: 0, y: 0 },
    { f: f("click1") + sec(0.6), s: 1.16, x: 0, y: 0 }, { f: f("click1") + sec(1.7), s: 1.0, x: 0, y: 0 },
    { f: f("ap3"), s: 1.0, x: 0, y: 0 }, { f: f("ap3") + sec(0.9), s: 1.07, x: 0, y: 0 }, { f: f("click3") + sec(0.5), s: 1.07, x: 0, y: 0 },
    { f: f("click3") + sec(1.5), s: 1.0, x: 0, y: 0 }, { f: sec(T.end), s: 1.035, x: 0, y: 0 },
  ]);

  const scroll = interpolate(frame, [0, f("ap2"), f("ap2") + sec(1.0), f("ap3"), f("ap3") + sec(0.9), f("text2") - sec(0.2), f("text2") + sec(0.9)], [0, 0, 196, 196, 476, 476, 700], { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const typed = frame < f("send");
  const running = frame >= f("send") && frame < f("done");

  // Approvals: pending glow while waiting, resolved flips the card to mint.
  const resolve = (click: number) => ramp(frame, click + 2, click + 8, 0, 1);
  const r1 = resolve(f("click1")), r2 = resolve(f("click2")), r3 = resolve(f("click3"));
  const glowFor = (enter: number, res: number) => ramp(frame, enter, enter + 14) * (1 - res);
  const press = (click: number) => ramp(frame, click - 3, click, 0, 1) * (1 - ramp(frame, click, click + 4, 0, 1));

  const cur = along(frame, [
    { f: f("cursorIn"), x: 1640, y: 930 }, { f: f("click1") - 4, x: 1252, y: 744 },
    { f: f("click1") + sec(1.2), x: 1252, y: 744 }, { f: f("click2") - 4, x: 1252, y: 814 }, { f: f("click2") + sec(0.7), x: 1252, y: 814 },
    { f: f("click3") - 4, x: 1252, y: 780 }, { f: f("click3") + sec(0.9), x: 1500, y: 860 },
  ]);
  const clickProg = (c: number) => ramp(frame, c, c + 14, 0, 1, theme.ease.out);
  const cursorClick = Math.max(clickProg(f("click1")) * (frame < f("click1") + 20 ? 1 : 0), frame >= f("click2") && frame < f("click2") + 20 ? clickProg(f("click2")) : 0, frame >= f("click3") && frame < f("click3") + 20 ? clickProg(f("click3")) : 0);
  const cursorOpacity = ramp(frame, f("cursorIn"), f("cursorIn") + 8, 0, 1) * (1 - ramp(frame, f("click3") + sec(0.9), f("click3") + sec(1.4), 0, 1));

  const Item: React.FC<{ y: number; at: number; children: React.ReactNode }> = ({ y, at, children }) => (
    <div style={{ position: "absolute", left: 40, right: 40, top: y }}><Entrance delay={at} rise={24}>{children}</Entrance></div>
  );

  return (
    <Scene>
      <AbsoluteFill style={{ opacity: 1 - exit }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "900px 690px", transform: `translateY(${(1 - win) * 70 + bob}px) scale(${cam.s * (0.93 + win * 0.07) * breathe})`, opacity: win }}>
          <div style={{ position: "absolute", left: 180, top: 90 }}>
            <AppWindow title="my-app — SIFNEX" sidebar={<Sidebar chatAt={f("send")} running={running} />}
              right={<Changes rows={[{ at: T.click1 + 0.3, path: "src/components/ThemeToggle.tsx", status: "created" }, { at: T.click2 + 0.3, path: "src/pages/Settings.tsx", status: "modified" }]} />}>
              {/* scrolling chat column */}
              <div style={{ position: "absolute", inset: 0, bottom: 128, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-scroll}px)` }}>
                  <Item y={Y.user} at={f("send")}><div style={{ height: 64, display: "flex", alignItems: "center", gap: 16, fontSize: 24 }}><span style={{ ...mono, fontSize: 16, color: C.textDim, background: C.panel, borderRadius: 8, padding: "4px 8px" }}>YOU</span>Add a dark mode toggle to the settings page</div></Item>
                  <Item y={Y.tool1} at={f("tool1")}><ToolRow label="Read" arg="src/pages/Settings.tsx" done={frame > f("tool1") + sec(0.7)} /></Item>
                  <Item y={Y.tool2} at={f("tool2")}><ToolRow label="Search" arg="useTheme" done={frame > f("tool2") + sec(0.65)} /></Item>
                  <div style={{ position: "absolute", left: 40, right: 40, top: Y.text, height: 64, display: "flex", alignItems: "center", gap: 14, fontSize: 24 }}>
                    <Logo size={32} /><WordReveal text="I'll add a ThemeToggle and wire it into Settings." delay={f("text")} per={3} gap={9} style={{ fontSize: 24 }} />
                  </div>
                  <Item y={Y.ap1} at={f("ap1")}>
                    <ApprovalCard title="create" risk="Changes files" summary="Create src/components/ThemeToggle.tsx" resolved={r1} glowAmount={glowFor(f("ap1"), r1)} approvePress={press(f("click1"))} height={330}>
                      <Diff lines={ap1Diff} start={f("ap1Diff")} />
                    </ApprovalCard>
                  </Item>
                  <Item y={Y.ap2} at={f("ap2")}>
                    <ApprovalCard title="edit" risk="Changes files" summary="Edit src/pages/Settings.tsx" resolved={r2} glowAmount={glowFor(f("ap2"), r2)} approvePress={press(f("click2"))} height={250}>
                      <Diff lines={ap2Diff} start={f("ap2Diff")} />
                    </ApprovalCard>
                  </Item>
                  <Item y={Y.ap3} at={f("ap3")}>
                    <ApprovalCard title="run" risk="Runs a command" summary="Run: npm test" resolved={r3} glowAmount={glowFor(f("ap3"), r3)} approvePress={press(f("click3"))} height={230}>
                      <div style={{ ...mono, fontSize: 21, background: "#0a0912", border: `1px solid ${C.line}`, borderRadius: 12, padding: "12px 16px", color: r3 > 0.5 ? C.applied : C.text }}>{r3 > 0.5 ? "✓ 14 tests passed" : "$ npm test"}</div>
                    </ApprovalCard>
                  </Item>
                  <div style={{ position: "absolute", left: 40, right: 40, top: Y.text2, height: 64, display: "flex", alignItems: "center", gap: 14, fontSize: 24 }}>
                    <Logo size={32} /><WordReveal text="Done. Dark mode toggle added and all tests pass." delay={f("text2")} per={3} gap={9} style={{ fontSize: 24 }} />
                  </div>
                  <Item y={Y.done} at={f("done")}>
                    <div style={{ height: 96, borderRadius: 16, border: `1.5px solid ${C.applied}77`, background: C.panel, boxShadow: `0 0 ${60 * ramp(frame, f("done"), f("done") + 20)}px rgba(99,230,176,0.28)`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px" }}>
                      <span style={{ fontSize: 24, fontWeight: 700 }}>2 files changed</span>
                      <span style={{ display: "flex", gap: 12 }}><Pill color={C.textDim}>Review diff</Pill><Pill color={C.primary}>Revert all</Pill></span>
                    </div>
                  </Item>
                </div>
              </div>
              {/* composer */}
              <div style={{ position: "absolute", left: 40, right: 40, bottom: 26, height: 100, borderRadius: 20, background: C.panel, border: `1.5px solid ${typed ? `${C.primary}88` : C.line}`, padding: "16px 24px" }}>
                <div style={{ fontSize: 24, height: 34, color: typed ? C.text : C.textDim }}>{typed ? <Typewriter text="Add a dark mode toggle to the settings page" start={f("typeStart")} cps={24} /> : "Tell SIFNEX what to do…"}</div>
                <div style={{ position: "absolute", left: 24, bottom: 12, display: "flex", gap: 8 }}>
                  {["Ask", "Plan", "Agent", "Auto"].map((m) => <Pill key={m} color={m === "Agent" ? C.primary : C.textDim} size={15}>{m}</Pill>)}
                  <Pill color={C.textDim} size={15}>Local model</Pill>
                </div>
              </div>
            </AppWindow>
          </div>
          <Cursor x={cur.x} y={cur.y} click={cursorClick} opacity={cursorOpacity} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
