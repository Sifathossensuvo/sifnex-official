import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 20): SVGProps<SVGSVGElement> => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true });

export const LogoMark = ({ size = 32, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden {...p}>
    <defs><linearGradient id="lm-g" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse"><stop stopColor="#8b7cf6" /><stop offset="1" stopColor="#8b7cf6" stopOpacity="0.45" /></linearGradient></defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#101016" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
    <path d="M42 20.5c-2.2-2.7-5.6-4-9.6-4-6.2 0-10.4 3-10.4 7.6 0 9.6 20.2 5.6 20.2 17.2 0 4.8-4.6 8.2-10.8 8.2-4.4 0-8.4-1.6-10.8-4.6" stroke="url(#lm-g)" strokeWidth="5.5" strokeLinecap="round" />
    <circle cx="42" cy="20.5" r="4.2" fill="#d6d0ff" /><circle cx="20.6" cy="44.9" r="4.2" fill="#d6d0ff" />
  </svg>
);

export const Github = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" /></svg>
);
export const Windows = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M3 5.6l7.6-1.05v7.1H3zM11.6 4.4L21 3v8.65h-9.4zM3 12.35h7.6v7.1L3 18.4zM11.6 12.35H21V21l-9.4-1.3z" /></svg>
);
export const Apple = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M15 6a3 3 0 00-3-3 3 3 0 00-3 3v0M6 8h12a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2v-9a2 2 0 012-2z" /></svg>;
export const Linux = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 17l6-6-6-6M12 19h8" /></svg>;
export const Download = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16" /></svg>;
export const Check = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const Cross = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>;
export const Copy = ({ size = 18, ...p }: P) => <svg {...base(size)} {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></svg>;
export const Menu = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const Play = ({ size = 18, ...p }: P) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><path d="M7 4.5v15l12-7.5z" /></svg>;
export const Pause = ({ size = 18, ...p }: P) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}><rect x="6" y="4.5" width="4.4" height="15" rx="1" /><rect x="13.6" y="4.5" width="4.4" height="15" rx="1" /></svg>;
export const Shield = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><path d="M12 3l8 3v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6l8-3z" /></svg>;
export const Lock = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>;
export const Folder = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>;
export const Terminal = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 17l6-6-6-6M12 19h8" /></svg>;
export const Key = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3" /></svg>;
export const Window = ({ size = 22, ...p }: P) => <svg {...base(size)} {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /></svg>;
export const ExternalLink = ({ size = 16, ...p }: P) => <svg {...base(size)} {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></svg>;
export const Chevron = ({ size = 18, ...p }: P) => <svg {...base(size)} {...p}><path d="M6 9l6 6 6-6" /></svg>;
export const Undo = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><path d="M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3" /></svg>;
export const Branch = ({ size = 20, ...p }: P) => <svg {...base(size)} {...p}><circle cx="6" cy="5" r="2.2" /><circle cx="6" cy="19" r="2.2" /><circle cx="18" cy="8" r="2.2" /><path d="M6 7.2v9.6M18 10.2c0 4-6 3-12 6" /></svg>;
