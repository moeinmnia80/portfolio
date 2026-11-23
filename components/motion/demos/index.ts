import type { ReactNode } from "react";

import { SplitDemo } from "./SplitDemo";
import { HoverRollDemo } from "./HoverRollDemo";
import { TypeLoopDemo } from "./TypeLoopDemo";
import { ScrambleDemo } from "./ScrambleDemo";
import { ScrollFillDemo } from "./ScrollFillDemo";
import { TextUtilsDemo } from "./TextUtilsDemo";
import { ImageRevealDemo } from "./ImageRevealDemo";
import { CompareDemo } from "./CompareDemo";
import { ParallaxDemo } from "./ParallaxDemo";
import { RevealDemo } from "./RevealDemo";
import { CountDemo } from "./CountDemo";
import { DrawDemo } from "./DrawDemo";
import { MarqueeDemo } from "./MarqueeDemo";
import { CursorDemo } from "./CursorDemo";
import { MagneticDemo } from "./MagneticDemo";
import { TiltDemo } from "./TiltDemo";
import { DragDemo } from "./DragDemo";
import { SpringDemo } from "./SpringDemo";
import { GyroDemo } from "./GyroDemo";
import { Carousel3DDemo } from "./Carousel3DDemo";
import { CollapseDemo } from "./CollapseDemo";
import { TabsDemo } from "./TabsDemo";
import { DockDemo } from "./DockDemo";
import { ShimmerDemo } from "./ShimmerDemo";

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
