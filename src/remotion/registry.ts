import type React from "react";
import { Guard, guardMeta } from "./Guard";
import { ModelSwitch, modelSwitchMeta } from "./ModelSwitch";
import { SessionDemo, sessionDemoMeta } from "./SessionDemo";
import { OgCard, ogMeta } from "./OgCard";
import { BrandSting, stingMeta } from "./Sting";

export interface CompMeta { id: string; width: number; height: number; fps: number; durationInFrames: number }
export interface CompEntry extends CompMeta { component: React.FC }

/** Shared by the website (<Player>) and Remotion Studio / CLI renders. */
export const compositions: Record<string, CompEntry> = {
  SessionDemo: { ...sessionDemoMeta, component: SessionDemo },
  ModelSwitch: { ...modelSwitchMeta, component: ModelSwitch },
  Guard: { ...guardMeta, component: Guard },
  BrandSting: { ...stingMeta, component: BrandSting },
  OgCard: { ...ogMeta, component: OgCard },
};
