"use client";

import type { IconComponent, IconStyle } from "@moeinmnia/icon";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";

import { downloadSvg, rawSvg } from "./utils";
import { actionClass, CopyAction } from "./CopyAction";
import { styleLabel, type IconEntry } from "@/lib/icon-meta";

type Props = {
  entry: IconEntry;
  Icon: IconComponent;
  style: IconStyle;
  /** stroked styles accept `strokeWidth` */
  stroked: boolean;
  size: number;
  stroke: number;
  /** "12 / 1104": where this icon is in the list the person is looking at */
  position: string;
  hasPrev: boolean;
  hasNext: boolean;
  onStep: (delta: -1 | 1) => void;
  onClose: () => void;
};

const code = "block overflow-x-auto border border-line bg-ink px-3 py-2 font-mono text-xs";

/**
 * One icon, large, with everything needed to use it. A native <dialog>: the browser provides the focus trap,
 * Escape, the inert page behind it and focus returning to the icon that opened it. On a phone it is a sheet
 * from the bottom edge, from `sm` up a centered card. Arrow keys step through the icons of the list.
 */
export function IconDialog({ entry, Icon, style, stroked, size, stroke, position, hasPrev, hasNext, onStep, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [saved, setSaved] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
  }, []);

  const props = [size !== 24 ? `size={${size}}` : "", stroked && stroke !== 1.5 ? `strokeWidth={${stroke}}` : ""].filter(Boolean).join(" ");
  const importLine = `import { ${entry.name} } from "@moeinmnia/icon/${style}";`;
  const jsx = `<${entry.name}${props ? ` ${props}` : ""} />`;
  const cliLine = `npx @moeinmnia/icon add ${entry.slug} --style=${style}`;
  const svg = () => rawSvg(preview.current?.querySelector("svg"), size);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" && hasPrev) onStep(-1);
    else if (e.key === "ArrowRight" && hasNext) onStep(1);
  };

  // a click on the dim area is a click on the <dialog> itself: the card inside fills it edge to edge
  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  const step = "label border border-line px-3 py-2 text-dim transition hover:border-accent hover:text-paper disabled:pointer-events-none disabled:opacity-30";

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={onBackdrop}
      onKeyDown={onKeyDown}
      className="icon-dialog m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-y-auto bg-ink p-0 text-paper backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:m-auto sm:max-h-[90svh] sm:max-w-lg sm:border sm:border-line"
    >
      <div className="grid gap-5 border-t border-line p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:border-t-0 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id={titleId} className="truncate font-mono text-xl">
              {entry.name}
            </h2>
            <p className="label mt-1 text-dim">
              {styleLabel(style)} · {entry.category} · {position}
            </p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={`${actionClass} shrink-0 !px-3 !py-1.5`}>
            ✕
          </button>
        </div>

        <div ref={preview} className="grid h-40 place-items-center border border-line bg-panel text-paper sm:h-48">
          <Icon size={72} strokeWidth={stroke} />
        </div>

        <div className="grid gap-2">
          <p className="label text-dim">Use it</p>
          <code className={code}>{importLine}</code>
          <code className={code}>{jsx}</code>
          <code className={code}>{cliLine}</code>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <CopyAction getText={() => importLine} className="w-full">
            Import
          </CopyAction>
          <CopyAction getText={() => cliLine} className="w-full">
            CLI
          </CopyAction>
          <CopyAction getText={svg} className="w-full">
            Copy SVG
          </CopyAction>
          <button
            type="button"
            className={`${actionClass} w-full`}
            onClick={() => {
              const text = svg();
              if (!text) return;
              downloadSvg(`${entry.slug}.svg`, text);
              setSaved(true);
              setTimeout(() => setSaved(false), 1400);
            }}
          >
            <span aria-live="polite">{saved ? "Saved" : "Download"}</span>
          </button>
        </div>
        <p className="text-xs text-dim">The SVG is {size}px with the stroke you set in the browser. It follows the text color where you paste it.</p>

        <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
          <button type="button" className={step} disabled={!hasPrev} onClick={() => onStep(-1)}>
            ← Previous
          </button>
          <button type="button" className={step} disabled={!hasNext} onClick={() => onStep(1)}>
            Next →
          </button>
        </div>
      </div>
    </dialog>
  );
}
