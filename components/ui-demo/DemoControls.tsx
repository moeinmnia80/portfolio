"use client";

import { Toggle } from "./PillToggle";
import { setPrefs, skins, usePrefs, type Prefs } from "./prefs";

export function DemoControls() {
  const prefs = usePrefs();

  return (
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
  );
}
