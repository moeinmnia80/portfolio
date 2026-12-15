import type { ReactNode } from "react";

import { DrawDemo } from "./DrawDemo";
import { TiltDemo } from "./TiltDemo";
import { DragDemo } from "./DragDemo";
import { GyroDemo } from "./GyroDemo";
import { TabsDemo } from "./TabsDemo";
import { DockDemo } from "./DockDemo";
import { SplitDemo } from "./SplitDemo";
import { CountDemo } from "./CountDemo";
import { RevealDemo } from "./RevealDemo";
import { CursorDemo } from "./CursorDemo";
import { SpringDemo } from "./SpringDemo";
import { CompareDemo } from "./CompareDemo";
import { MarqueeDemo } from "./MarqueeDemo";
import { ShimmerDemo } from "./ShimmerDemo";
import { TypeLoopDemo } from "./TypeLoopDemo";
import { ScrambleDemo } from "./ScrambleDemo";
import { ParallaxDemo } from "./ParallaxDemo";
import { MagneticDemo } from "./MagneticDemo";
import { CollapseDemo } from "./CollapseDemo";
import { HoverRollDemo } from "./HoverRollDemo";
import { TextUtilsDemo } from "./TextUtilsDemo";
import { ScrollFillDemo } from "./ScrollFillDemo";
import { Carousel3DDemo } from "./Carousel3DDemo";
import { ImageRevealDemo } from "./ImageRevealDemo";

/** demo id (same id as its entry in ../registry.ts) -> the demo component */
export const demos: Record<string, () => ReactNode> = {
  "split-text": SplitDemo,
  "hover-roll": HoverRollDemo,
  "type-loop": TypeLoopDemo,
  scramble: ScrambleDemo,
  "scroll-fill": ScrollFillDemo,
  "text-utils": TextUtilsDemo,
  "image-reveal": ImageRevealDemo,
  compare: CompareDemo,
  parallax: ParallaxDemo,
  reveal: RevealDemo,
  "count-up": CountDemo,
  draw: DrawDemo,
  marquee: MarqueeDemo,
  cursor: CursorDemo,
  magnetic: MagneticDemo,
  tilt: TiltDemo,
  drag: DragDemo,
  spring: SpringDemo,
  gyro: GyroDemo,
  carousel3d: Carousel3DDemo,
  collapse: CollapseDemo,
  tabs: TabsDemo,
  dock: DockDemo,
  shimmer: ShimmerDemo,
};
