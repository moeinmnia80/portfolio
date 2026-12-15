"use client";

import { useEffect, useRef, useState } from "react";

import { clamp, resolvePanel } from "./utils";
import { SKILLS_SNAP, SKILLS_UNPIN_QUERY } from "@/constants/skills";

/**
 * Pins the section and turns vertical scroll into discrete panel changes.
 *
 * While the person scrolls, `active` follows their intent right away (one panel per gesture). When
 * scrolling goes quiet, the page glides to that panel's exact position, so a panel is never left
 * half way. Outside the pinned range nothing is snapped, so the strip can never trap the scroll.
 * Only passive listeners and one timer are used; there is no per-frame loop.
 */
export function useSkillsSnap(count: number) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const mq = matchMedia(SKILLS_UNPIN_QUERY);
    const last = count - 1;
    let anchor = 0; // panel the strip last settled on
    let shown = 0; // panel currently shown
    let target: number | null = null; // panel a snap is gliding towards
    let touching = false;
    let listening = false;
    let timer = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const span = rect.height - innerHeight;
      const raw = span > 0 ? -rect.top / span : 0;
      return {
        span,
        top: rect.top + scrollY,
        t: clamp(raw, 0, 1) * last,
        inside: raw >= 0 && raw <= 1,
      };
    };

    const show = (index: number) => {
      if (index === shown) return;
      shown = index;
      setActive(index);
    };

    const schedule = () => {
      clearTimeout(timer);
      timer = window.setTimeout(settle, SKILLS_SNAP.idleMs);
    };

    function settle() {
      timer = 0;
      if (touching) return; // a finger is still down: wait for it to lift
      if (target !== null) {
        anchor = target;
        target = null;
      }
      const { span, top, t, inside } = measure();
      const goal = inside ? resolvePanel(t, anchor, last) : Math.round(t);
      show(goal);
      const offPx = Math.abs(t - goal) * (span / last);
      if (!inside || offPx <= SKILLS_SNAP.alignedPx) {
        anchor = goal;
        return;
      }
      target = goal;
      scrollTo({ top: top + (span * goal) / last, behavior: "smooth" });
      schedule();
    }

    const onScroll = () => {
      if (target === null) {
        const { t, inside } = measure();
        show(inside ? resolvePanel(t, anchor, last) : Math.round(t));
      }
      schedule();
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      schedule();
    };

    const enable = () => {
      if (listening) return;
      listening = true;
      setPinned(true);
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", onScroll, { passive: true });
      addEventListener("touchstart", onTouchStart, { passive: true });
      addEventListener("touchend", onTouchEnd, { passive: true });
      addEventListener("touchcancel", onTouchEnd, { passive: true });
      schedule(); // measures once the pinned height is laid out
    };
    const disable = () => {
      if (!listening) return;
      listening = false;
      clearTimeout(timer);
      target = null;
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchend", onTouchEnd);
      removeEventListener("touchcancel", onTouchEnd);
      setPinned(false);
    };
    const sync = () => (mq.matches ? disable() : enable());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      disable();
    };
  }, [count]);

  return { root, active, pinned };
}
