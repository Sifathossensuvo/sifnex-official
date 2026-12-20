import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ramp } from "./kit";
import { theme } from "./theme";

const C = theme.colors;

export const Logo: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
    <defs><linearGradient id="lg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse"><stop stopColor={C.primary} /><stop offset="1" stopColor={C.primary} stopOpacity="0.45" /></linearGradient></defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#101016" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
    <path d="M42 20.5c-2.2-2.7-5.6-4-9.6-4-6.2 0-10.4 3-10.4 7.6 0 9.6 20.2 5.6 20.2 17.2 0 4.8-4.6 8.2-10.8 8.2-4.4 0-8.4-1.6-10.8-4.6" stroke="url(#lg)" strokeWidth="5.5" strokeLinecap="round" />
    <circle cx="42" cy="20.5" r="4.2" fill="#d6d0ff" /><circle cx="20.6" cy="44.9" r="4.2" fill="#d6d0ff" />
  </svg>
);

export const Pill: React.FC<{ color: string; children: React.ReactNode; size?: number }> = ({ color, children, size = 17 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", height: size + 14, padding: "0 12px", borderRadius: 9, fontSize: size, fontWeight: 600, color, background: `${color}1f`, border: `1px solid ${color}44`, whiteSpace: "nowrap" }}>{children}</span>
);

export const mono: React.CSSProperties = { fontFamily: theme.fonts.mono, fontWeight: 500 };

/** Status glyph: spinner while running, then a drawn check. */
export const Status: React.FC<{ done: boolean; color?: string; size?: number }> = ({ done, color = C.applied, size = 24 }) => {
  const frame = useCurrentFrame();
  if (!done) return <span style={{ width: size, height: size, borderRadius: "50%", border: `3px solid ${C.line}`, borderTopColor: C.primary, transform: `rotate(${frame * 14}deg)`, display: "inline-block" }} />;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>;
};

export const ToolRow: React.FC<{ label: string; arg: string; done: boolean; color?: string }> = ({ label, arg, done, color }) => (
  <div style={{ height: 48, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", borderRadius: 12, background: C.bgAlt, border: `1px solid ${C.line}`, fontSize: 21 }}>
    <span style={{ fontWeight: 700, color: C.text, minWidth: 74 }}>{label}</span>
    <span style={{ ...mono, color: C.textDim, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontSize: 20 }}>{arg}</span>
    <Status done={done} color={color} />
  </div>
);

export type DiffLine = { k: "+" | "-" | " "; text: string };
export const Diff: React.FC<{ lines: DiffLine[]; start: number; per?: number }> = ({ lines, start, per = 4 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ ...mono, fontSize: 20, lineHeight: "30px", background: "#0a0912", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 0", overflow: "hidden" }}>
      {lines.map((l, i) => {
        const p = ramp(frame, start + i * per, start + i * per + 8);
        return (
          <div key={i} style={{ padding: "0 16px", whiteSpace: "pre", opacity: p, transform: `translateX(${(1 - p) * -14}px)`, color: l.k === "+" ? "#b6f5d8" : l.k === "-" ? "#ffb4bb" : C.textDim, background: l.k === "+" ? "rgba(99,230,176,0.10)" : l.k === "-" ? "rgba(255,107,122,0.10)" : "transparent" }}>
            <span style={{ opacity: 0.6, marginRight: 14 }}>{l.k}</span>{l.text}
          </div>
        );
      })}
    </div>
  );
};

export const Button: React.FC<{ kind: "approve" | "deny" | "ghost"; children: React.ReactNode; pressed?: number }> = ({ kind, children, pressed = 0 }) => {
  const bg = kind === "approve" ? C.applied : "transparent";
  return <span style={{ display: "inline-flex", alignItems: "center", height: 44, padding: "0 24px", borderRadius: 11, fontSize: 21, fontWeight: 700, background: bg, color: kind === "approve" ? "#06281b" : C.textDim, border: kind === "ghost" ? `1px solid ${C.line}` : "none", transform: `scale(${1 - pressed * 0.07})`, filter: `brightness(${1 + pressed * 0.2})` }}>{children}</span>;
};

/** The approval card: the one element that carries a glow while it is pending. */
export const ApprovalCard: React.FC<{ title: string; risk: string; summary: string; resolved: number; glowAmount: number; children?: React.ReactNode; approvePress?: number; height?: number }> =
  ({ title, risk, summary, resolved, glowAmount, children, approvePress = 0, height }) => {
    const border = resolved > 0.5 ? C.applied : C.consent;
    return (
      <div style={{ height, borderRadius: 18, background: C.panel, border: `1.5px solid ${border}${resolved > 0.5 ? "88" : "aa"}`, boxShadow: `0 0 ${70 * glowAmount}px ${C.consentGlow}, 0 30px 60px -30px rgba(0,0,0,0.7)`, overflow: "hidden" }}>
        <div style={{ height: 52, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", background: "rgba(255,255,255,0.03)", borderBottom: `1px solid ${C.line}` }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3l8 3v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6l8-3z" stroke={border} strokeWidth="2" strokeLinejoin="round" /></svg>
          <span style={{ fontWeight: 700, fontSize: 21 }}>{resolved > 0.5 ? "Approved by you" : "Approval needed"}</span>
          <Pill color={resolved > 0.5 ? C.applied : C.consent}>{risk}</Pill>
        </div>
        <div style={{ padding: "16px 20px 0", fontSize: 23, fontWeight: 600 }}>{summary}</div>
        <div style={{ padding: "12px 20px 0" }}>{children}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, padding: "14px 20px" }}>
          {resolved > 0.5 ? <span style={{ color: C.applied, fontWeight: 700, fontSize: 21 }}>Applied</span> : <><Button kind="ghost">Deny</Button><Button kind="approve" pressed={approvePress}>Approve</Button></>}
        </div>
        <span style={{ display: "none" }}>{title}</span>
      </div>
    );
  };

/** Faux app chrome. `children` is the main column. */
export const AppWindow: React.FC<{ sidebar: React.ReactNode; right: React.ReactNode; title: string; children: React.ReactNode; w?: number; h?: number }> = ({ sidebar, right, title, children, w = 1560, h = 900 }) => (
  <div style={{ width: w, height: h, borderRadius: 26, background: C.bg, border: `1.5px solid ${C.line}`, boxShadow: "0 80px 140px -40px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.03) inset", overflow: "hidden", display: "flex", flexDirection: "column" }}>
    <div style={{ height: 56, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", borderBottom: `1px solid ${C.line}`, background: C.bgAlt }}>
      {["#ff6b7a", "#ffb454", "#63e6b0"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: "50%", background: c, opacity: 0.75 }} />)}
      <span style={{ marginLeft: 24, fontSize: 19, color: C.textDim, ...mono }}>{title}</span>
    </div>
    <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
      <div style={{ width: 260, borderRight: `1px solid ${C.line}`, background: C.bgAlt }}>{sidebar}</div>
      <div style={{ flex: 1, position: "relative", minWidth: 0, overflow: "hidden" }}>{children}</div>
      <div style={{ width: 380, borderLeft: `1px solid ${C.line}`, background: C.bgAlt }}>{right}</div>
    </div>
  </div>
);

export const Cursor: React.FC<{ x: number; y: number; click?: number; opacity?: number }> = ({ x, y, click = 0, opacity = 1 }) => (
  <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y}px)`, opacity, pointerEvents: "none", zIndex: 50 }}>
    {click > 0 && click < 1 && <span style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: "50%", border: `3px solid ${C.text}`, opacity: 1 - click, transform: `scale(${0.3 + click * 1.3})` }} />}
    <svg width="34" height="40" viewBox="0 0 34 40" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))", transform: `scale(${1 - (click > 0 && click < 0.4 ? 0.12 : 0)})` }}>
      <path d="M3 2l26 18-12 2.5L12 35 3 2z" fill="#fff" stroke="#0a0912" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  </div>
);

/** Position along a smooth path through waypoints (eased between each pair). */
export const along = (frame: number, pts: { f: number; x: number; y: number }[]) => ({
  x: interpolate(frame, pts.map((p) => p.f), pts.map((p) => p.x), { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  y: interpolate(frame, pts.map((p) => p.f), pts.map((p) => p.y), { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
});
