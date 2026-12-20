import { Player, type PlayerRef } from "@remotion/player";
import { forwardRef, useEffect } from "react";
import { compositions } from "../remotion/registry";

/** Loaded lazily: keeps Remotion (~200 kB) out of the first page load. Reports when it has mounted. */
const PlayerInner = forwardRef<PlayerRef, { name: string; onMounted: () => void }>(function PlayerInner({ name, onMounted }, ref) {
  const c = compositions[name];
  useEffect(() => { onMounted(); }, [onMounted]);
  if (!c) return null;
  return (
    <Player
      ref={ref} component={c.component} durationInFrames={c.durationInFrames} fps={c.fps}
      compositionWidth={c.width} compositionHeight={c.height}
      style={{ width: "100%", height: "100%" }} controls={false} loop autoPlay={false} clickToPlay={false}
      doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} initiallyMuted acknowledgeRemotionLicense
      errorFallback={() => null}
    />
  );
});
export default PlayerInner;
