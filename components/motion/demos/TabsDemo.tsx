"use client";

import { useState } from "react";
import { MorphTabs } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function TabsDemo() {
  const [tab, setTab] = useState<"prod" | "staging" | "dev">("prod");
  return (
    <Stage>
      <MorphTabs className="flex gap-6 border-b border-line pb-3 text-accent" role="tablist" aria-label="Environment">
        {(["prod", "staging", "dev"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={tab === m}
            data-active={tab === m ? "true" : "false"}
            onClick={() => setTab(m)}
            className={`label pb-1 ${tab === m ? "text-accent" : "text-dim hover:text-paper"}`}
          >
            {m}
          </button>
        ))}
      </MorphTabs>
      <p className="mt-4 font-mono text-sm text-dim" role="tabpanel">
        Active environment: {tab}
      </p>
    </Stage>
  );
}
