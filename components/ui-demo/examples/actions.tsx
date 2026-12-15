"use client";

import { useState } from "react";

import "../css/actions.css";
import { Link } from "../../ui-lib/link";
import { Button } from "../../ui-lib/button";
import { Toggle } from "../../ui-lib/toggle";
import { IconButton } from "../../ui-lib/icon-button";
import { ButtonGroup } from "../../ui-lib/button-group";
import { ToggleGroup, ToggleGroupItem } from "../../ui-lib/toggle-group";

export function ButtonVariants() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </>
  );
}

export function ButtonSizes() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}

export function ButtonLoading() {
  const [loading, setLoading] = useState(false);

  function save() {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  }

  return (
    <Button loading={loading} onClick={save}>
      {loading ? "Saving" : "Save changes"}
    </Button>
  );
}

export function ButtonAsLink() {
  return (
    <Button asChild variant="outline">
      <a href="https://www.npmjs.com/package/@moeinmnia/ui" target="_blank" rel="noreferrer">
        View on npm
      </a>
    </Button>
  );
}

export function IconButtonDemo() {
  return (
    <>
      <IconButton
        label="Add item"
        icon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        }
      />
      <IconButton
        label="Delete"
        variant="outline"
        icon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M5 7h14M10 11v6M14 11v6M8 7l1-3h6l1 3M7 7l1 13h8l1-13" />
          </svg>
        }
      />
      <IconButton
        label="Settings"
        variant="ghost"
        size="lg"
        icon={
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        }
      />
    </>
  );
}

export function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Text alignment">
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  );
}

export function ButtonGroupVertical() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline">Zoom in</Button>
      <Button variant="outline">Reset</Button>
      <Button variant="outline">Zoom out</Button>
    </ButtonGroup>
  );
}

export function ToggleDemo() {
  return (
    <>
      <Toggle aria-label="Bold">Bold</Toggle>
      <Toggle variant="outline" defaultPressed aria-label="Italic">
        Italic
      </Toggle>
    </>
  );
}

export function ToggleControlled() {
  const [pressed, setPressed] = useState(false);

  return (
    <>
      <Toggle variant="outline" pressed={pressed} onPressedChange={setPressed}>
        Mute notifications
      </Toggle>
      <span>{pressed ? "Muted" : "Sound on"}</span>
    </>
  );
}

export function ToggleGroupSingle() {
  const [view, setView] = useState("grid");

  return (
    <ToggleGroup type="single" variant="outline" value={view} onValueChange={setView} aria-label="Layout">
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function ToggleGroupMultiple() {
  return (
    <ToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Text style">
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  );
}

export function LinkDemo() {
  return (
    <>
      <Link href="#">Default link</Link>
      <Link href="#" variant="muted">
        Muted link
      </Link>
      <Link href="https://github.com/moeinmnia80/ui" external>
        External link
      </Link>
    </>
  );
}
