"use client";

import { SplitText } from "@moeinmnia/motion/react";
import { useState } from "react";

import { Choice, Replay, Stage } from "./shared";

const splitVariants = ["up", "down", "fade", "blur", "scale", "rotate", "mask", "mask-down"] as const;
const splitOrders = ["start", "end", "center", "random"] as const;

export function SplitDemo() {
  const [variant, setVariant] = useState<(typeof splitVariants)[number]>("mask");
  const [from, setFrom] = useState<(typeof splitOrders)[number]>("start");
  const [run, setRun] = useState(0);
  return (
    <Stage className="grid gap-6">
      <SplitText
        key={`${variant}-${from}-${run}`}
        as="p"
        by="chars"
        variant={variant}
        from={from}
        step={28}
        className="text-4xl font-semibold tracking-tight md:text-6xl"
      >
        Built to move.
      </SplitText>
      <div className="grid gap-3">
        <Choice label="variant" value={variant} options={splitVariants} onChange={setVariant} />
        <Choice label="from" value={from} options={splitOrders} onChange={setFrom} />
        <div>
          <Replay onClick={() => setRun((n) => n + 1)} />
        </div>
      </div>
    </Stage>
  );
}
