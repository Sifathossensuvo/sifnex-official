// Single source of truth for every composition. Never inline a colour, easing or spring in a component.
import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#0a0912",          // Midnight
    bgAlt: "#121024",       // Dusk
    panel: "#17142c",
    line: "rgba(190, 180, 255, 0.14)",
    text: "#f0eeff",        // Moon
    textDim: "#9c98c4",     // Mist
    primary: "#8b7cf6",     // Violet: the agent / brand (the one hero colour)
    consent: "#ffb454",     // Amber: "needs your decision"
    applied: "#63e6b0",     // Mint: applied / allowed
    blocked: "#ff6b7a",     // Coral: blocked
    glow: "rgba(139, 124, 246, 0.42)",
    consentGlow: "rgba(255, 180, 84, 0.42)",
  },
  fonts: {
    display: "'Bricolage Grotesque Variable', 'Noto Sans Bengali Variable', system-ui, sans-serif",
    body: "'Instrument Sans Variable', 'Noto Sans Bengali Variable', system-ui, sans-serif",
    mono: "'JetBrains Mono Variable', ui-monospace, Menlo, Consolas, monospace",
  },
  // Linear easing is forbidden.
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),     // entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1),  // camera moves
    in: Easing.bezier(0.7, 0, 0.84, 0),      // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
} as const;
