import { Reveal } from "@moeinmnia/motion/react";

interface AboutFocusProps {
  label: string;
  items: readonly string[];
  className?: string;
}

export function AboutFocus({ label, items, className = "" }: AboutFocusProps) {
  return (
    <Reveal
      className={`flex flex-col gap-4 border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <p className="label text-accent">{label}</p>
      <ul className="flex flex-wrap gap-2" aria-label={label}>
        {items.map((item) => (
          <li
            key={item}
            className="label border border-line px-3 py-1.5 text-paper/90"
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
