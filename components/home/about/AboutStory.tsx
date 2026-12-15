import { Reveal } from "@moeinmnia/motion/react";

interface AboutStoryProps {
  paragraphs: readonly string[];
  className?: string;
}

/** First paragraph is the lead; the rest read as two quiet columns. */
export function AboutStory({ paragraphs, className = "" }: AboutStoryProps) {
  const [lead, ...rest] = paragraphs;

  return (
    <Reveal
      as="div"
      className={`border border-line bg-panel p-7 md:p-10 ${className}`}
    >
      <p className="text-xl font-medium leading-snug tracking-tight text-paper md:text-2xl">
        {lead}
      </p>
      <div className="mt-8 grid gap-6 border-t border-line pt-8 text-dim md:grid-cols-2 md:gap-10 ">
        {rest.map((text) => (
          <p key={text.slice(0, 32)} className="leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    </Reveal>
  );
}
