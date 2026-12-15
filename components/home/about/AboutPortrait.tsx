import Image from "next/image";

import { Reveal } from "@moeinmnia/motion/react";

import { site } from "@/data/site";
import { ABOUT_PORTRAIT } from "@/constants/about";

interface AboutPortraitProps {
  className?: string;
}

/** Cut-out portrait on an accent panel: the dark jacket needs a light backdrop to read. */
export function AboutPortrait({ className = "" }: AboutPortraitProps) {
  return (
    <Reveal
      variant="zoom"
      className={`group relative isolate aspect-4/5 overflow-hidden bg-accent text-on-accent lg:aspect-auto lg:min-h-160 ${className}`}
    >
      <div aria-hidden="true" className="about-dots absolute inset-0 -z-10" />
      <span
        aria-hidden="true"
        className="h1 absolute left-1/2 -translate-x-1/2 top-6 -z-10 select-none text-[clamp(4.5rem,15vw,10rem)] text-on-accent/10"
      >
        {ABOUT_PORTRAIT.watermark}
      </span>
      <Image
        src={ABOUT_PORTRAIT.src}
        alt={ABOUT_PORTRAIT.alt}
        width={ABOUT_PORTRAIT.width}
        height={ABOUT_PORTRAIT.height}
        sizes={ABOUT_PORTRAIT.sizes}
        className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 bg-ink/80 px-4 py-3 text-paper backdrop-blur-md md:inset-x-5 md:bottom-5">
        <div className="min-w-0">
          <p className="truncate font-semibold tracking-tight">{site.name}</p>
          <p className="label mt-1 truncate text-dim">{site.role}</p>
        </div>
        <span className="label shrink-0 text-accent">@{site.handle}</span>
      </div>
    </Reveal>
  );
}
