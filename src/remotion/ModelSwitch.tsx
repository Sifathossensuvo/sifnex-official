import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Entrance, Scene, WordReveal, ramp, useBreathe, useSec } from "./kit";
import { Logo, mono } from "./ui";
import { theme } from "./theme";

const C = theme.colors;
export const modelSwitchMeta = { id: "ModelSwitch", width: 1280, height: 960, fps: 30, durationInFrames: 360 } as const;

const HUB = { x: 640, y: 440 };
const PROVIDERS = [
  { name: "OpenAI", tag: "Cloud · your own API key" },
  { name: "Anthropic", tag: "Cloud · your own API key" },
  { name: "Google Gemini", tag: "Cloud · free tier available, with limits" },
  { name: "OpenRouter", tag: "One key, many models" },
  { name: "Ollama", tag: "Runs on your machine · no key needed" },
  { name: "Custom endpoint", tag: "LM Studio, vLLM, Groq, Together…" },
];
const RX = 440, RY = 290;
const pos = (i: number) => {
  const a = ((-90 + i * 60) * Math.PI) / 180;
  return { x: HUB.x + Math.cos(a) * RX, y: HUB.y + Math.sin(a) * RY };
};

export const ModelSwitch: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sec = useSec();
  const t0 = sec(0.55), seg = sec(1.9);
  const idx = Math.min(5, Math.max(0, Math.floor((frame - t0) / seg)));
  const local = frame - t0 - idx * seg;
  const started = frame >= t0;
  const breathe = useBreathe(0.02, 24);
  const exit = ramp(frame, durationInFrames - 12, durationInFrames - 2, 0, 1, theme.ease.in);

  return (
    <Scene>
      <AbsoluteFill style={{ opacity: 1 - exit }}>
        {/* orbit guide */}
        <svg width="1280" height="960" style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={HUB.x} cy={HUB.y} rx={RX} ry={RY} fill="none" stroke={C.line} strokeWidth="1.5" strokeDasharray="4 10" />
          {PROVIDERS.map((_, i) => { const p = pos(i); const active = started && i === idx; return active ? null : <line key={i} x1={p.x} y1={p.y} x2={HUB.x} y2={HUB.y} stroke={C.line} strokeWidth="1.5" strokeDasharray="2 8" />; })}
          {started && (() => {
            const p = pos(idx);
            const len = Math.hypot(p.x - HUB.x, p.y - HUB.y);
            const draw = ramp(local, 0, 16);
            const out = ramp(local, seg - 8, seg - 1, 0, 1, theme.ease.in);
            const mx = HUB.x + (p.x - HUB.x) * 0.55, my = HUB.y + (p.y - HUB.y) * 0.55;
            return (
              <g opacity={1 - out}>
                <line x1={HUB.x} y1={HUB.y} x2={p.x} y2={p.y} stroke={C.primary} strokeWidth="4" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
                {[0, 1, 2].map((k) => {
                  const q = ((local * 0.035 + k / 3) % 1);
                  const dir = k % 2 === 0 ? q : 1 - q;
                  return <circle key={k} cx={HUB.x + (p.x - HUB.x) * dir} cy={HUB.y + (p.y - HUB.y) * dir} r="6" fill={k % 2 === 0 ? C.text : C.primary} opacity={draw} />;
                })}
                {/* approvals are the same whichever model is connected */}
                <g transform={`translate(${mx}, ${my})`} opacity={ramp(local, 10, 22)}>
                  <circle r="26" fill={C.bg} stroke={C.consent} strokeWidth="2.5" />
                  <path d="M0 -12l11 4v8c0 6-4.5 10-11 12-6.500-2-11-6-11-12v-8l11-4z" fill="none" stroke={C.consent} strokeWidth="2.5" strokeLinejoin="round" />
                </g>
              </g>
            );
          })()}
        </svg>

        {/* hub */}
        <div style={{ position: "absolute", left: HUB.x - 90, top: HUB.y - 90, width: 180, height: 180, transform: `scale(${breathe})`, display: "grid", placeItems: "center" }}>
          <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: "absolute", transform: `rotate(${frame * 0.35}deg)` }}>
            <circle cx="90" cy="90" r="84" fill="none" stroke={C.line} strokeWidth="2" strokeDasharray="3 9" />
            <circle cx="90" cy="90" r="64" fill="none" stroke={`${C.primary}55`} strokeWidth="2" />
          </svg>
          <Logo size={96} />
        </div>

        {/* provider nodes */}
        {PROVIDERS.map((p, i) => {
          const q = pos(i);
          const active = started && i === idx;
          const on = active ? ramp(local, 0, 10) : 0;
          return (
            <div key={p.name} style={{ position: "absolute", left: q.x - 125, top: q.y - 36, width: 250, height: 72 }}>
              <Entrance delay={4 + i * 4} rise={22}>
                <div style={{ height: 72, borderRadius: 18, display: "grid", placeItems: "center", background: active ? `${C.primary}26` : C.bgAlt, border: `1.5px solid ${active ? C.primary : C.line}`, boxShadow: active ? `0 0 ${60 * on}px ${C.glow}` : "none", fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 28, letterSpacing: "-0.01em", color: active ? C.text : C.textDim, transform: `scale(${1 + on * 0.05})` }}>{p.name}</div>
              </Entrance>
            </div>
          );
        })}

        {/* info card: what this connection means */}
        <div style={{ position: "absolute", left: 220, right: 220, top: 790, height: 130, display: "grid", placeItems: "center", textAlign: "center" }}>
          {started && (
            <div key={idx} style={{ opacity: ramp(local, 4, 16) * (1 - ramp(local, seg - 9, seg - 1, 0, 1, theme.ease.in)), transform: `translateY(${(1 - ramp(local, 4, 16)) * 20}px)` }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 54, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{PROVIDERS[idx]?.name}</div>
              <div style={{ marginTop: 10, fontSize: 28, color: C.textDim }}>{PROVIDERS[idx]?.tag}</div>
            </div>
          )}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, display: "flex", justifyContent: "center", fontSize: 26, color: C.textDim, ...mono }}>
          <WordReveal text="same project · same approvals · your choice of model" delay={sec(0.3)} per={3} gap={12} style={{ justifyContent: "center" }} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
