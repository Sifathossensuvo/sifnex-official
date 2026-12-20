import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "./theme";

/** All timing derives from fps: sec(1.5) is always 1.5 seconds regardless of the composition fps. */
export const useSec = () => {
  const { fps } = useVideoConfig();
  return (s: number) => Math.round(s * fps);
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ramp = (frame: number, from: number, to: number, a = 0, b = 1, easing: (t: number) => number = theme.ease.out) =>
  interpolate(frame, [from, to], [a, b], { easing, ...clamp });

/** Spring progress 0..1 starting at `delay` frames. */
export const useSpring = (delay = 0, config: Record<string, number> = theme.spring.smooth) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

/** Premium entrance: opacity + rise + scale together. Optional exit (faster than the entrance). */
export const Entrance: React.FC<{ delay?: number; exitAt?: number; rise?: number; children: React.ReactNode; style?: React.CSSProperties }> =
  ({ delay = 0, exitAt, rise = 36, children, style }) => {
    const frame = useCurrentFrame();
    const p = useSpring(delay);
    const out = exitAt === undefined ? 0 : ramp(frame, exitAt, exitAt + 10, 0, 1, theme.ease.in);
    return (
      <div style={{
        opacity: p * (1 - out),
        transform: `translateY(${interpolate(p, [0, 1], [rise, 0]) - out * 24}px) scale(${interpolate(p, [0, 1], [0.95, 1]) - out * 0.03})`,
        ...style,
      }}>{children}</div>
    );
  };

/** Staggered children, 3–6 frame offsets. */
export const Stagger: React.FC<{ start?: number; gap?: number; exitAt?: number; children: React.ReactNode[] }> = ({ start = 0, gap = 4, exitAt, children }) => (
  <>{React.Children.map(children, (c, i) => <Entrance delay={start + i * gap} exitAt={exitAt}>{c}</Entrance>)}</>
);

/** Word-by-word reveal. Pixel gap (not em) so big type never collapses. */
export const WordReveal: React.FC<{ text: string; delay?: number; per?: number; gap?: number; style?: React.CSSProperties }> =
  ({ text, delay = 0, per = 3, gap = 10, style }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    return (
      <div style={{ display: "flex", flexWrap: "wrap", columnGap: gap, ...style }}>
        {text.split(" ").map((w, i) => {
          const p = spring({ frame: frame - delay - i * per, fps, config: theme.spring.snappy });
          return <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)` }}>{w}</span>;
        })}
      </div>
    );
  };

/** Types text out. Rate derives from fps. */
export const Typewriter: React.FC<{ text: string; start: number; cps?: number; caret?: boolean }> = ({ text, start, cps = 26, caret = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.max(0, Math.min(text.length, Math.floor(((frame - start) / fps) * cps)));
  const blink = Math.floor(frame / (fps * 0.5)) % 2 === 0;
  return <span>{text.slice(0, n)}{caret && <span style={{ opacity: n < text.length || blink ? 1 : 0, color: theme.colors.primary }}>▍</span>}</span>;
};

/** Layer 1: background mesh. Never a flat colour. */
export const BgMesh: React.FC<{ tint?: string }> = ({ tint = theme.colors.primary }) => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 55) * 50, d2 = Math.cos(frame / 70) * 40;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div style={{ position: "absolute", width: 1300, height: 1300, borderRadius: "50%", top: -520, left: -320 + d1, filter: "blur(60px)", background: `radial-gradient(circle, ${tint}38, transparent 62%)` }} />
      <div style={{ position: "absolute", width: 1000, height: 1000, borderRadius: "50%", bottom: -460, right: -260 - d2, filter: "blur(80px)", background: `radial-gradient(circle, ${theme.colors.consent}18, transparent 65%)` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${theme.colors.line} 1px, transparent 1px), linear-gradient(90deg, ${theme.colors.line} 1px, transparent 1px)`, backgroundSize: "96px 96px", opacity: 0.35, maskImage: "radial-gradient(ellipse at 50% 40%, black 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 20%, transparent 75%)" }} />
    </AbsoluteFill>
  );
};

/** Layer 4: colour grade, above content and below grain. */
export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.primary, mixBlendMode: "soft-light", opacity: 0.2 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.14), transparent 26%, transparent 72%, rgba(0,0,0,0.24))" }} />
  </AbsoluteFill>
);

/** Layer 5a: procedural film grain (no asset). */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`;
  return <AbsoluteFill style={{ pointerEvents: "none", backgroundImage: noise, backgroundSize: "220px", backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`, opacity: 0.06, mixBlendMode: "overlay" }} />;
};

/** Layer 5b: vignette, the topmost layer. */
export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.38) 100%)" }} />
);

/** The full five-layer scene stack: mesh -> content -> grade -> grain -> vignette. */
export const Scene: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint }) => (
  <AbsoluteFill style={{ fontFamily: theme.fonts.body, color: theme.colors.text, overflow: "hidden" }}>
    <BgMesh tint={tint} />
    {children}
    <Grade />
    <Grain />
    <Vignette />
  </AbsoluteFill>
);

/** Idle breathing so nothing on screen is ever dead still. */
export const useBreathe = (amp = 0.012, speed = 22) => 1 + Math.sin(useCurrentFrame() / speed) * amp;
export const useFloat = (px = 4, speed = 30) => Math.sin(useCurrentFrame() / speed) * px;

/** Camera: scale + pan with a heavy ease, applied to a wrapper. */
export const camera = (frame: number, keys: { f: number; s: number; x: number; y: number }[]) => {
  const fs = keys.map((k) => k.f);
  const o = { easing: theme.ease.inOut, ...clamp };
  return {
    s: interpolate(frame, fs, keys.map((k) => k.s), o),
    x: interpolate(frame, fs, keys.map((k) => k.x), o),
    y: interpolate(frame, fs, keys.map((k) => k.y), o),
  };
};

/** Soft glow for the ONE hero element of a beat. */
export const glow = (color: string, strength = 1) => `0 0 ${60 * strength}px ${color}, 0 0 ${140 * strength}px ${color.replace(/0\.\d+\)/, "0.18)")}`;
