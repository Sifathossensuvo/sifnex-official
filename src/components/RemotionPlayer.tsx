import type { PlayerRef } from "@remotion/player";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import { useInView, usePrefersReducedMotion } from "../lib/hooks";
import { Pause, Play } from "./icons";

const PlayerInner = lazy(() => import("./PlayerInner"));
const ASPECT: Record<string, string> = { SessionDemo: "16 / 9", ModelSwitch: "4 / 3", Guard: "4 / 3", BrandSting: "16 / 9" };

interface Props { name: keyof typeof ASPECT; label: string; className?: string; eager?: boolean; rounded?: boolean }

/**
 * A Remotion composition playing live in the page.
 * - A pre-rendered poster (a real frame of the same composition) is shown instantly and stays on top
 *   until playback actually starts, so the frame is never blank.
 * - The player code loads only when near the viewport, plays only while visible, and pauses when scrolled away.
 * - Reduced-motion users get the poster and a Play button; nothing moves until they ask.
 * - A pause button is always available.
 */
export function RemotionPlayer({ name, label, className = "", eager = false, rounded = true }: Props) {
  const { d } = useI18n();
  const reduced = usePrefersReducedMotion();
  const [wrap, near] = useInView<HTMLDivElement>("300px", 0);
  const visible = useStrictVisible(wrap);
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(reduced);
  const ref = useRef<PlayerRef>(null);
  const onMounted = useCallback(() => setMounted(true), []);

  useEffect(() => { if ((near || eager) && !loaded) setLoaded(true); }, [near, eager, loaded]);
  useEffect(() => { setPaused(reduced); }, [reduced]);

  // The poster fades out on the first real "play".
  useEffect(() => {
    const p = ref.current;
    if (!mounted || !p) return;
    const on = () => setStarted(true);
    p.addEventListener("play", on);
    return () => p.removeEventListener("play", on);
  }, [mounted]);

  // Play only while visible and not paused by the user. Re-runs once the player has mounted.
  useEffect(() => {
    const p = ref.current;
    if (!mounted || !p) return;
    if (visible && !paused) p.play(); else p.pause();
  }, [mounted, visible, paused]);

  return (
    <div ref={wrap} className={`relative overflow-hidden bg-dusk ${rounded ? "rounded-3xl" : ""} ${className}`} style={{ aspectRatio: ASPECT[name] }} role="img" aria-label={label}>
      {loaded && <Suspense fallback={null}><div className="absolute inset-0"><PlayerInner ref={ref} name={name} onMounted={onMounted} /></div></Suspense>}
      <img src={`/posters/${name}.webp`} alt="" width={1600} height={900} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"}
        className="pointer-events-none absolute inset-0 z-[5] size-full object-cover transition-opacity duration-500" style={{ opacity: started ? 0 : 1 }} />
      <button type="button" onClick={() => setPaused((v) => !v)}
        className="absolute bottom-3 right-3 z-10 grid size-10 place-items-center rounded-full border border-haze bg-midnight/70 text-moon backdrop-blur-md transition hover:scale-105 hover:bg-midnight"
        aria-label={paused ? d.hero.play : d.hero.pause} aria-pressed={!paused}>
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}

/** Strict visibility (>=30% on screen) used to start/stop playback. */
function useStrictVisible(ref: React.RefObject<HTMLDivElement | null>): boolean {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setV(!!e?.isIntersecting), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, [ref]);
  return v;
}
