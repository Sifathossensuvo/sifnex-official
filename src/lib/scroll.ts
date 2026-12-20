import Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;

export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smoothly scrolls to an element by id, accounting for the sticky header. */
export function scrollToId(id: string, immediate = false): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (instance && !immediate) instance.scrollTo(el, { offset: -84, duration: 1.1 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
}
