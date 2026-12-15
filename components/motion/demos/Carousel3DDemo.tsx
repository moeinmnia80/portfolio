"use client";

import { useEffect, useRef } from "react";
import { cube3d } from "@moeinmnia/motion/core";
import { Carousel3D } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

const faces = [
  ["FRONT", "bg-accent text-on-accent"],
  ["RIGHT", "bg-ink text-paper border border-line"],
  ["BACK", "bg-accent-2 text-on-accent-2"],
  ["LEFT", "bg-ink text-paper border border-line"],
  ["TOP", "bg-paper text-ink"],
  ["BOTTOM", "bg-ink text-accent border border-line"],
] as const;

export function Carousel3DDemo() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const cubeApi = useRef<ReturnType<typeof cube3d> | null>(null);
  useEffect(() => {
    if (!cubeRef.current) return;
    const api = cube3d(cubeRef.current, { size: 150, perspective: 900 });
    cubeApi.current = api;
    return () => api.destroy();
  }, []);
  return (
    <Stage className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <Carousel3D radius={230} autoSpeed={14} className="h-[320px] w-full" aria-hidden="true">
        {["reveal", "splitText", "hoverRoll", "imageReveal", "cursor", "typeLoop"].map((fn, i) => (
          <div key={fn} className="flex h-44 w-40 flex-col justify-between border border-line bg-ink/95 p-4 shadow-2xl">
            <span className="label text-accent">0{i + 1}</span>
            <h4 className="font-mono text-sm">{fn}()</h4>
          </div>
        ))}
      </Carousel3D>
      <div className="flex flex-col items-center gap-6">
        <div ref={cubeRef} className="h-52 w-52" aria-hidden="true">
          <div data-cube3d-box="">
            {faces.map(([label, cls]) => (
              <div key={label} className={`grid place-items-center font-mono text-lg font-bold ${cls}`}>
                {label}
              </div>
            ))}
          </div>
        </div>
        <div className="label flex flex-wrap justify-center gap-1.5">
          {faces.map(([label], idx) => (
            <button
              key={label}
              type="button"
              onClick={() => cubeApi.current?.rotateToFace(idx)}
              className="border border-line px-2.5 py-2 text-dim transition hover:border-accent hover:text-paper"
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={() => cubeApi.current?.resumeAuto()} className="bg-accent px-2.5 py-2 text-on-accent">
            AUTO
          </button>
        </div>
      </div>
    </Stage>
  );
}

/* ----------------------------------- ui ----------------------------------- */
