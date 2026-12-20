import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene } from "./kit";
import { ApprovalCard, Diff, Logo, type DiffLine } from "./ui";
import { theme } from "./theme";

export const ogMeta = { id: "OgCard", width: 1200, height: 630, fps: 30, durationInFrames: 90 } as const;
const lines: DiffLine[] = [
  { k: "+", text: "export function ThemeToggle() {" },
  { k: "+", text: "  return <Switch />;" },
  { k: "+", text: "}" },
];

/** Static social-share image (render frame 80). */
export const OgCard: React.FC = () => (
  <Scene>
    <AbsoluteFill style={{ padding: "64px 70px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}><Logo size={56} /><span style={{ fontFamily: theme.fonts.display, fontWeight: 800, letterSpacing: "0.22em", fontSize: 34 }}>SIFNEX</span></div>
      <div style={{ marginTop: 56, width: 640, fontFamily: theme.fonts.display, fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.035em", fontStretch: "85%" }}>An AI coding agent that asks before it acts.</div>
      <div style={{ position: "absolute", left: 70, bottom: 60, fontSize: 27, color: theme.colors.textDim }}>Free &amp; open source · Windows · macOS · Linux · any model</div>
      <div style={{ position: "absolute", right: 56, top: 150, width: 440, transform: "rotate(2.5deg)" }}>
        <ApprovalCard title="x" risk="Changes files" summary="Create ThemeToggle.tsx" resolved={0} glowAmount={1} height={310}><Diff lines={lines} start={0} per={1} /></ApprovalCard>
      </div>
    </AbsoluteFill>
  </Scene>
);
