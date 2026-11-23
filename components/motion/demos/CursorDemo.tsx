"use client";

import { Cursor } from "@moeinmnia/motion/react";
import { type CursorVariant } from "@moeinmnia/motion/core";
import { useEffect, useRef, useState } from "react";

import { Choice, Stage } from "./shared";

const cursorVariants: readonly CursorVariant[] = ["dot", "blend", "ring", "dual", "label"];

export function CursorDemo() {
  const [variant, setVariant] = useState<CursorVariant>("blend");
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // the cursor is page-wide, so switch it off as soon as the lab leaves the screen
  useEffect(() => {
    const el = box.current;
    if (!el || !on) return;
    const io = new IntersectionObserver(([e]) => !e?.isIntersecting && setOn(false));
    io.observe(el);
    return () => io.disconnect();
  }, [on]);

  return (
    <Stage className="grid gap-6">
      <div ref={box} className="grid gap-3 grid-cols-[minmax(0,1fr)] md:grid-cols-[repeat(3,minmax(0,1fr))]">
        <a
          href="#cursor"
          data-cursor-label="View"
          className="grid min-h-40 place-items-center bg-accent p-6 text-center text-xl font-semibold text-on-accent"
        >
          data-cursor-label=“View”
        </a>
        <div
          data-cursor-style="blend"
          className="grid min-h-40 place-items-center border border-line p-6 text-center text-xl font-semibold"
        >
          data-cursor-style=“blend”
        </div>
        <button type="button" className="grid min-h-40 place-items-center border border-line p-6 text-xl font-semibold">
          Buttons grow it
        </button>
      </div>
      <div className="grid gap-3">
        <Choice label="variant" value={variant} options={cursorVariants} onChange={setVariant} />
        <p className="text-sm text-dim" aria-live="polite">
          {{
            dot: "dot: a small dot that grows over links and buttons.",
            blend: "blend: a disc that inverts the colors under it.",
            ring: "ring: a hollow circle that grows over links.",
            dual: "dual: a ring that lags behind plus a dot that does not.",
            label: "label: a disc that shows the text of the box you hover (try the first one).",
          }[variant]}
        </p>
        <div>
          <button
            type="button"
            aria-pressed={on}
            onClick={() => setOn((v) => !v)}
            className={`label px-4 py-3 ${on ? "bg-accent text-on-accent" : "border border-line text-dim hover:text-paper"}`}
          >
            {on ? "Cursor on" : "Turn the cursor on"}
          </button>
          <p className="mt-3 text-sm text-dim">Needs a mouse or trackpad; hidden on touch screens and with reduced motion.</p>
        </div>
      </div>
      {on && <Cursor key={variant} variant={variant} />}
    </Stage>
  );
}
