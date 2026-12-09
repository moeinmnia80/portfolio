"use client";

import "../ui-lib/ui.css";

import { Badge } from "../ui-lib/badge";
import { Button } from "../ui-lib/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui-lib/card";
import { Field, FieldLabel } from "../ui-lib/field";
import { Input } from "../ui-lib/input";
import { Progress } from "../ui-lib/progress";
import { Switch } from "../ui-lib/switch";
import { skins } from "./prefs";

/** The same small screen in every skin: only the `data-ui-skin` attribute differs. */
export function SkinShowcase() {
  return (
    <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
      {skins.map(([skin, label]) => (
        <div key={skin} className="bg-ink">
          <p className="label border-b border-line px-4 py-3 text-dim">{label}</p>
          <div
            data-ui-skin={skin}
            data-ui-theme="dark"
            style={{ background: "var(--ui-canvas)", color: "var(--ui-fg)", fontFamily: "var(--ui-font)" }}
            className="p-5"
          >
            <Card>
              <CardHeader>
                <CardTitle as="h3">Project settings</CardTitle>
                <CardDescription>Shown in the {label.toLowerCase()} skin.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Field>
                  <FieldLabel>Name</FieldLabel>
                  <Input defaultValue="my-app" />
                </Field>
                <label className="flex items-center gap-3 text-sm">
                  <Switch defaultChecked /> Public
                </label>
                <Progress value={68} aria-label="Storage used" size="sm" />
                <Badge variant="outline">68% of storage</Badge>
              </CardContent>
              <CardFooter>
                <Button>Save</Button>
                <Button variant="outline">Cancel</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ))}
    </div>
  );
}
