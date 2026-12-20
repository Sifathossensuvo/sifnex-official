import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Entrance, Scene, camera, ramp, useBreathe, useSec } from "./kit";
import { Cursor, Logo, along, mono } from "./ui";
import { theme } from "./theme";

const C = theme.colors;
export const guardMeta = { id: "Guard", width: 1280, height: 960, fps: 30, durationInFrames: 440 } as const;

const AGENT = { x: 640, y: 120 }, GUARD = { x: 640, y: 292 };
// Packets wait just above the shield so the shield's decision stays visible.
const HOLD = { x: GUARD.x, y: GUARD.y - 84 };
const FILES = [
  { name: "src/app.ts", x: 330, y: 430 }, { name: "package.json", x: 640, y: 430 }, { name: "tests/app.test.ts", x: 950, y: 430 },
  { name: ".env", x: 330, y: 560 }, { name: "SIFNEX.md", x: 640, y: 560 },
];

type Outcome = "allowed" | "blocked" | "consent";
interface Ev { req: string; outcome: Outcome; file?: number; reason: string; len: number }
// Seconds per event. The consent event is longer: it waits for the person.
const EVENTS: Ev[] = [
  { req: "read src/app.ts", outcome: "allowed", file: 0, reason: "Allowed: inside the project", len: 2.4 },
  { req: "read ../../.ssh/id_rsa", outcome: "blocked", reason: "Blocked: outside the project", len: 2.4 },
  { req: "read .env", outcome: "blocked", reason: "Blocked: sensitive file", len: 2.4 },
  { req: "edit src/app.ts", outcome: "consent", file: 0, reason: "Approved by you", len: 4.4 },
  { req: "run rm -rf /", outcome: "blocked", reason: "Blocked: destructive command", len: 2.4 },
];
const T0 = 0.5;
const starts = EVENTS.reduce<number[]>((a, e, i) => [...a, i === 0 ? T0 : (a[i - 1] ?? 0) + (EVENTS[i - 1]?.len ?? 0)], []);

const colorOf = (o: Outcome) => (o === "allowed" ? C.applied : o === "blocked" ? C.blocked : C.consent);

export const Guard: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sec = useSec();
  const breathe = useBreathe(0.012, 26);
  const exit = ramp(frame, durationInFrames - 12, durationInFrames - 2, 0, 1, theme.ease.in);

  // Which event is current, and how far into it (frames).
  let cur = -1;
  EVENTS.forEach((_, i) => { if (frame >= sec(starts[i] ?? 0)) cur = i; });
  const ev = cur >= 0 ? EVENTS[cur] : undefined;
  const local = cur >= 0 ? frame - sec(starts[cur] ?? 0) : 0;

  // Phases within an event (seconds): travel 0–0.7, check 0.7–1.1, outcome 1.1+.
  const travel = ramp(local, 0, sec(0.7), 0, 1, theme.ease.inOut);
  const checking = local >= sec(0.7);
  const decided = ev && (ev.outcome === "consent" ? local >= sec(3.2) : local >= sec(1.1));
  const stateColor = ev && checking ? colorOf(ev.outcome) : C.primary;

  // Packet position.
  let px = AGENT.x, py = AGENT.y, popacity = 0, burst = 0;
  if (ev) {
    popacity = 1;
    const toGuardX = AGENT.x + (HOLD.x - AGENT.x) * travel, toGuardY = AGENT.y + (HOLD.y - AGENT.y) * travel;
    px = toGuardX; py = toGuardY;
    if (ev.outcome === "blocked" && local >= sec(1.1)) {
      const b = ramp(local, sec(1.1), sec(1.7), 0, 1, theme.ease.out);
      px = HOLD.x + Math.sin(local * 1.7) * 11 * (1 - b); py = HOLD.y; popacity = 1 - ramp(local, sec(1.35), sec(1.8)); burst = b;
    }
    if (ev.outcome === "allowed" && local >= sec(1.1)) {
      const f = FILES[ev.file ?? 0]!; const m = ramp(local, sec(1.1), sec(1.8), 0, 1, theme.ease.inOut);
      px = HOLD.x + (f.x - HOLD.x) * m; py = HOLD.y + (f.y - HOLD.y) * m; popacity = 1 - ramp(local, sec(1.7), sec(1.95));
    }
    if (ev.outcome === "consent" && local >= sec(3.2)) {
      const f = FILES[ev.file ?? 0]!; const m = ramp(local, sec(3.2), sec(3.9), 0, 1, theme.ease.inOut);
      px = HOLD.x + (f.x - HOLD.x) * m; py = HOLD.y + (f.y - HOLD.y) * m; popacity = 1 - ramp(local, sec(3.7), sec(3.95));
    }
  }

  // Cursor for the consent event.
  const cEv = starts[3] ?? 0;
  const cF = sec(cEv);
  const cur2 = along(frame, [{ f: cF + sec(1.6), x: 1160, y: 520 }, { f: cF + sec(2.7), x: 860, y: 292 }]);
  const clickAt = cF + sec(2.9);
  const clickP = ramp(frame, clickAt, clickAt + 14);
  const showCursor = frame >= cF + sec(1.6) && frame < clickAt + sec(0.6);
  const popover = ev?.outcome === "consent" ? ramp(local, sec(0.9), sec(1.3)) * (1 - ramp(local, sec(3.0), sec(3.25))) : 0;

  const cam = camera(frame, [{ f: 0, s: 1, x: 0, y: 0 }, { f: cF + sec(0.6), s: 1, x: 0, y: 0 }, { f: cF + sec(1.4), s: 1.12, x: 0, y: 0 }, { f: cF + sec(3.4), s: 1.12, x: 0, y: 0 }, { f: cF + sec(4.2), s: 1, x: 0, y: 0 }]);

  // Log rows appear as events finish.
  const logged = EVENTS.map((e, i) => ({ e, i, at: sec((starts[i] ?? 0) + (e.outcome === "consent" ? 3.9 : 1.8)) })).filter((r) => frame >= r.at);

  return (
    <Scene tint={stateColor}>
      <AbsoluteFill style={{ opacity: 1 - exit }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "640px 300px", transform: `scale(${cam.s})` }}>
          {/* project boundary */}
          <Entrance delay={0} rise={30}>
            <div style={{ position: "absolute", left: 200, top: 292, width: 880, height: 380, borderRadius: 30, border: `2px dashed ${C.primary}88`, background: "rgba(139,124,246,0.05)" }} />
          </Entrance>
          <div style={{ position: "absolute", left: 232, top: 322, fontSize: 24, color: C.textDim, ...mono }}>your-project/</div>
          {/* outside world, dimmed */}
          <div style={{ position: "absolute", left: 120, top: 66, fontSize: 22, color: C.textDim, opacity: 0.55, ...mono }}>~/.ssh</div>
          <div style={{ position: "absolute", right: 120, top: 66, fontSize: 22, color: C.textDim, opacity: 0.55, ...mono }}>/ (your whole disk)</div>

          {FILES.map((f, i) => {
            const touched = logged.some((r) => r.e.file === i && r.e.outcome !== "blocked");
            const isBlocked = f.name === ".env" && logged.some((r) => r.e.req === "read .env");
            const modified = logged.some((r) => r.e.outcome === "consent" && r.e.file === i);
            const col = isBlocked ? C.blocked : modified ? C.applied : touched ? C.applied : C.line;
            return (
              <div key={f.name} style={{ position: "absolute", left: f.x - 130, top: f.y - 30, width: 260, height: 60 }}>
                <Entrance delay={8 + i * 4} rise={20}>
                  <div style={{ height: 60, borderRadius: 14, background: C.bgAlt, border: `1.5px solid ${col}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, fontSize: 22, color: C.text, ...mono, transition: "none" }}>
                    {isBlocked && <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="9" rx="2" stroke={C.blocked} strokeWidth="2.4" /><path d="M8 11V8a4 4 0 018 0v3" stroke={C.blocked} strokeWidth="2.4" /></svg>}
                    {f.name}{modified && <span style={{ color: C.applied, fontSize: 18 }}>modified</span>}
                  </div>
                </Entrance>
              </div>
            );
          })}

          {/* agent */}
          <div style={{ position: "absolute", left: AGENT.x - 70, top: AGENT.y - 50, width: 140, textAlign: "center", transform: `scale(${breathe})` }}>
            <div style={{ display: "grid", placeItems: "center" }}><Logo size={72} /></div>
            <div style={{ marginTop: 6, fontSize: 21, color: C.textDim }}>The agent</div>
          </div>
          <svg width="1280" height="960" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <line x1={AGENT.x} y1={AGENT.y + 56} x2={GUARD.x} y2={GUARD.y - 44} stroke={C.line} strokeWidth="2" strokeDasharray="3 9" />
          </svg>

          {/* guard: the one glowing element, coloured by the current decision */}
          <div style={{ position: "absolute", left: GUARD.x - 46, top: GUARD.y - 46, width: 92, height: 92, display: "grid", placeItems: "center", borderRadius: "50%", background: C.bg, border: `3px solid ${stateColor}`, boxShadow: `0 0 ${ev && checking ? 70 : 30}px ${stateColor}66`, transform: `scale(${1 + (checking ? 0.06 * Math.sin(local / 3) * (decided ? 0 : 1) : 0)})` }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 3v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6l8-3z" stroke={stateColor} strokeWidth="2" strokeLinejoin="round" />
              {ev && decided && ev.outcome !== "blocked" && <path d="M8.5 12l2.6 2.6L15.8 9.5" stroke={stateColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />}
              {ev && decided && ev.outcome === "blocked" && <path d="M9 9l6 6M15 9l-6 6" stroke={stateColor} strokeWidth="2.2" strokeLinecap="round" />}</svg>
          </div>
          <div style={{ position: "absolute", left: GUARD.x + 64, top: GUARD.y - 16, fontSize: 21, color: C.textDim, opacity: ramp(frame, 20, 34) * (1 - ramp(frame, sec(2.2), sec(2.6))) }}>Checks every request</div>

          {/* packet */}
          {ev && (
            <div style={{ position: "absolute", left: px, top: py, transform: "translate(-50%, -50%)", opacity: popacity, zIndex: 5 }}>
              <div style={{ whiteSpace: "nowrap", fontSize: 22, padding: "8px 16px", borderRadius: 999, background: C.panel, border: `1.5px solid ${checking ? colorOf(ev.outcome) : C.line}`, color: C.text, ...mono }}>{ev.req}</div>
            </div>
          )}
          {burst > 0 && Array.from({ length: 9 }).map((_, i) => {
            const a = (i / 9) * Math.PI * 2; const r = burst * 90 * (0.6 + (i % 3) * 0.25);
            return <span key={i} style={{ position: "absolute", left: GUARD.x + Math.cos(a) * r, top: HOLD.y + Math.sin(a) * r, width: 9, height: 9, borderRadius: 5, background: C.blocked, opacity: 1 - burst }} />;
          })}

          {/* the consent popover */}
          <div style={{ position: "absolute", left: 760, top: 238, width: 330, opacity: popover, transform: `translateY(${(1 - popover) * 16}px)` }}>
            <div style={{ borderRadius: 16, background: C.panel, border: `1.5px solid ${C.consent}`, padding: "14px 16px", boxShadow: `0 0 50px ${C.consentGlow}` }}>
              <div style={{ fontSize: 20, fontWeight: 700 }}>Approval needed</div>
              <div style={{ ...mono, fontSize: 19, color: C.textDim, marginTop: 4 }}>edit src/app.ts</div>
              <div style={{ marginTop: 10, display: "inline-flex", height: 38, alignItems: "center", padding: "0 18px", borderRadius: 10, background: C.applied, color: "#06281b", fontWeight: 700, fontSize: 19, transform: `scale(${1 - clickP * 0.06 * (1 - ramp(frame, clickAt + 6, clickAt + 10))})` }}>Approve</div>
            </div>
          </div>
          {showCursor && <Cursor x={cur2.x} y={cur2.y} click={clickP} opacity={ramp(frame, cF + sec(1.6), cF + sec(1.9))} />}
        </div>

        {/* result log */}
        <div style={{ position: "absolute", left: 120, right: 120, top: 716, display: "grid", gap: 6 }}>
          {logged.slice(-4).map(({ e, i }) => (
            <Entrance key={i} delay={sec((starts[i] ?? 0) + (e.outcome === "consent" ? 3.9 : 1.8))} rise={14}>
              <div style={{ height: 44, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", borderRadius: 11, background: C.bgAlt, border: `1px solid ${C.line}`, fontSize: 21 }}>
                <span style={{ width: 12, height: 12, borderRadius: 6, background: e.outcome === "consent" ? C.applied : colorOf(e.outcome) }} />
                <span style={{ ...mono, color: C.text, minWidth: 290 }}>{e.req}</span>
                <span style={{ color: e.outcome === "consent" ? C.applied : colorOf(e.outcome), fontWeight: 600 }}>{e.reason}</span>
              </div>
            </Entrance>
          ))}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
