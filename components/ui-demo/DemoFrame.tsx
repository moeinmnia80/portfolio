"use client";

import { Suspense, useState, type ReactNode } from "react";

import "../ui-lib/ui.css";
import { pill } from "./pill";
import { usePrefs } from "./prefs";
import { getDemo } from "./registry";
import { LazyMount } from "./LazyMount";
import { DemoControls } from "./DemoControls";
import { Skeleton } from "@/components/ui-lib/skeleton";

interface Props {
  id: string;
  code: ReactNode;
}

export function DemoFrame({ id, code }: Props) {
  const Demo = getDemo(id);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const prefs = usePrefs();
  if (!Demo) return null;

  return (
    <div className="min-w-0 border border-line">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line bg-panel px-3 py-2">
        <div role="group" aria-label="Preview or code" className="flex items-center gap-1">
          <button type="button" aria-pressed={tab === "preview"} onClick={() => setTab("preview")} className={pill(tab === "preview")}>
            Preview
          </button>
          <button type="button" aria-pressed={tab === "code"} onClick={() => setTab("code")} className={pill(tab === "code")}>
            Code
          </button>
        </div>
        <DemoControls />
      </div>

      <div hidden={tab !== "preview"}>
        {/* the stage: scoped skin / theme / shape / direction. Overlays render inside it, so they inherit them */}
        <div
          data-ui-skin={prefs.skin}
          data-ui-theme={prefs.theme}
          data-ui-shape={prefs.shape === "sharp" ? "sharp" : undefined}
          dir={prefs.dir}
          style={{ background: "var(--ui-canvas)", color: "var(--ui-fg)", fontFamily: "var(--ui-font)" }}
          className="flex min-h-44 flex-wrap items-center justify-center gap-4 p-6 text-sm sm:p-10"
        >
          <LazyMount>
            <Suspense fallback={<Skeleton aria-hidden="true" style={{ minHeight: "7rem", width: "100%" }} />}>
              <Demo />
            </Suspense>
          </LazyMount>
        </div>
      </div>
      <div hidden={tab !== "code"} className="[&>div]:border-0">
        {code}
      </div>
    </div>
  );
}
