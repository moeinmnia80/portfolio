"use client";

import "../ui-lib/ui.css";
import { useState, type ReactNode } from "react";

import { demos } from "./registry";
import { setPrefs, skins, usePrefs, type Prefs } from "./prefs";

const pill = (on: boolean) =>
  `border px-2.5 py-1 text-xs transition ${
    on ? "border-accent text-accent" : "border-line text-dim hover:text-paper"
  }`;

function Toggle<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={pill(value === v)}>
          {text}
        </button>
      ))}
    </div>
  );
}

/**
 * One live example: the real component on a stage, a code tab beside it. The toolbar (skin, theme, direction,
 * shape) is shared by every example on the page, and only affects the stage, never the website around it.
 * `code` is rendered on the server (highlighted) and handed in as a slot.
 */
export function DemoFrame({ id, code }: { id: string; code: ReactNode }) {
  const Demo = demos[id];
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
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <label className="flex items-center gap-2 text-xs text-dim">
            Skin
            <select
              value={prefs.skin}
              onChange={(e) => setPrefs({ skin: e.target.value })}
              className="border border-line bg-ink px-2 py-1 text-xs text-paper"
            >
              {skins.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <Toggle<Prefs["theme"]> label="Theme" value={prefs.theme} onChange={(theme) => setPrefs({ theme })} options={[["dark", "Dark"], ["light", "Light"]]} />
          <Toggle<Prefs["dir"]> label="Direction" value={prefs.dir} onChange={(dir) => setPrefs({ dir })} options={[["ltr", "LTR"], ["rtl", "RTL"]]} />
          <Toggle<Prefs["shape"]> label="Shape" value={prefs.shape} onChange={(shape) => setPrefs({ shape })} options={[["round", "Round"], ["sharp", "Sharp"]]} />
        </div>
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
          <Demo />
        </div>
      </div>
      <div hidden={tab !== "code"} className="[&>div]:border-0">
        {code}
      </div>
    </div>
  );
}
