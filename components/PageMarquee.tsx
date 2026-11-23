import { Marquee } from "@moeinmnia/motion/react";

/** Each page brings its own marquee: pass the words that belong to that page. */
export function PageMarquee({
  items,
  label,
  speed = 38,
}: {
  items: readonly string[];
  label: string;
  speed?: number;
}) {
  return (
    <section aria-label={label} className="border-y border-line py-6">
      <Marquee speed={speed} gap={40}>
        {items.map((item) => (
          <span
            key={item}
            className="label flex items-center gap-10 whitespace-nowrap text-dim  cursor-default"
          >
            <span className="hover:text-accent transition-colors duration-200">
              {item}
            </span>
            <span aria-hidden="true" className="text-accent">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
