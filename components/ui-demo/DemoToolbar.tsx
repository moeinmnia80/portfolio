"use client";

import "./css/skins.css";
import { setPrefs, skins, usePrefs, type Prefs } from "./prefs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui-lib/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui-lib/select";

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <ToggleGroup type="single" size="sm" variant="outline" aria-label={label} value={value} onValueChange={(v) => v && onChange(v as T)}>
      {options.map(([v, text]) => (
        <ToggleGroupItem key={v} value={v}>
          {text}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

/**
 * The look every example on the page is shown in: skin, theme, direction, shape. One bar for the whole page (the
 * choice is shared through the prefs store), sticky so it is always at hand while you read.
 */
export function DemoToolbar() {
  const prefs = usePrefs();
  return (
    <div role="toolbar" aria-label="Preview settings" className="sticky top-16 z-20 -mx-1 mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border border-line bg-ink/90 px-3 py-2 backdrop-blur">
      <span className="label text-dim">Preview</span>
      <Select value={prefs.skin} onValueChange={(skin) => setPrefs({ skin })}>
        <SelectTrigger aria-label="Skin" size="sm" className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {skins.map(([v, l]) => (
            <SelectItem key={v} value={v}>
              {l}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Choice<Prefs["theme"]> label="Theme" value={prefs.theme} onChange={(theme) => setPrefs({ theme })} options={[["dark", "Dark"], ["light", "Light"]]} />
      <Choice<Prefs["dir"]> label="Direction" value={prefs.dir} onChange={(dir) => setPrefs({ dir })} options={[["ltr", "LTR"], ["rtl", "RTL"]]} />
      <Choice<Prefs["shape"]> label="Shape" value={prefs.shape} onChange={(shape) => setPrefs({ shape })} options={[["round", "Round"], ["sharp", "Sharp"]]} />
    </div>
  );
}
