import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene, WordReveal, ramp, useBreathe, useSec } from "./kit";
import { theme } from "./theme";

const C = theme.colors;
export const stingMeta = { id: "BrandSting", width: 1920, height: 1080, fps: 30, durationInFrames: 180 } as const;

const S_PATH = "M42 20.5c-2.2-2.7-5.6-4-9.6-4-6.2 0-10.4 3-10.4 7.6 0 9.6 20.2 5.6 20.2 17.2 0 4.8-4.6 8.2-10.8 8.2-4.4 0-8.4-1.6-10.8-4.6";

export const BrandSting: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const sec = useSec();
  const tile = spring({ frame, fps, config: theme.spring.bouncy });
  const draw = ramp(frame, sec(0.25), sec(1.15), 0, 1, theme.ease.inOut);
  const ticks = spring({ frame: frame - sec(0.95), fps, config: theme.spring.snappy });
  const ripple = ramp(frame, sec(0.9), sec(2.2), 0, 1, theme.ease.out);
  const breathe = useBreathe(0.015, 26);
  const exit = ramp(frame, durationInFrames - 12, durationInFrames - 2, 0, 1, theme.ease.in);
  const letters = "SIFNEX".split("");

  return (
    <Scene>
      <AbsoluteFill style={{ opacity: 1 - exit, alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", left: 960 - 260, top: 360 - 260, width: 520, height: 520, borderRadius: "50%", border: `2px solid ${C.primary}`, opacity: (1 - ripple) * 0.5 * (ripple > 0 ? 1 : 0), transform: `scale(${0.5 + ripple * 1.5})` }} />
        <div style={{ position: "absolute", top: 205, transform: `scale(${tile * breathe})`, opacity: Math.min(1, tile) }}>
          <svg width="310" height="310" viewBox="0 0 64 64" fill="none" style={{ filter: `drop-shadow(0 0 ${50 * draw}px ${C.glow})` }}>
            <rect x="2" y="2" width="60" height="60" rx="16" fill="#101016" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            <path d={S_PATH} stroke={C.primary} strokeWidth="5.5" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            <circle cx="42" cy="20.5" r="4.2" fill="#d6d0ff" opacity={ticks} transform={`translate(42 20.5) scale(${ticks}) translate(-42 -20.5)`} />
            <circle cx="20.6" cy="44.9" r="4.2" fill="#d6d0ff" opacity={ticks} transform={`translate(20.6 44.9) scale(${ticks}) translate(-20.6 -44.9)`} />
          </svg>
        </div>
        <div style={{ position: "absolute", top: 590, display: "flex", columnGap: 26, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 150, letterSpacing: "-0.02em", lineHeight: 1 }}>
          {letters.map((l, i) => {
            const p = spring({ frame: frame - sec(0.7) - i * 3, fps, config: theme.spring.snappy });
            return <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [50, 0])}px)` }}>{l}</span>;
          })}
        </div>
        <div style={{ position: "absolute", top: 800, fontSize: 52, color: C.textDim, fontWeight: 500 }}>
          <WordReveal text="Your model. Your code. Your call." delay={sec(1.7)} per={4} gap={16} style={{ justifyContent: "center" }} />
        </div>
      </AbsoluteFill>
    </Scene>
  );
};
