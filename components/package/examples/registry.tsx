import type { ComponentType } from "react";

import { UiExamples } from "@/components/ui-demo/UiExamples";
import { IconExamples } from "@/components/icon-demo/IconExamples";
import { MotionExamples } from "@/components/motion/MotionExamples";

/**
 * The examples page of every package that has live ones. Packages that are not listed here get the list of
 * planned examples (UpcomingExamples). Keep in step with `examples` in data/packages/<slug>.ts.
 */
export const liveExamples: Record<string, ComponentType> = {
  motion: MotionExamples,
  ui: UiExamples,
  icon: IconExamples,
};
