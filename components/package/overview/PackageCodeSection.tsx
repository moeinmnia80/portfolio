import { Reveal } from "@moeinmnia/motion/react";

import { CodeBlock } from "@/components/CodeBlock";

/** Title and copy on the left, one code sample on the right. Used for both "install" and "syntax". */
export function PackageCodeSection({
  id,
  label,
  title,
  text,
  lang,
  code,
  tinted = false,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  lang: string;
  code: string;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      data-section={label}
      aria-labelledby={`${id}-title`}
      className={`border-t border-line ${tinted ? "bg-panel" : ""}`}
    >
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <p className="label text-accent">{label}</p>
          <Reveal as="h2" id={`${id}-title`} className="h2 mt-4 text-[clamp(2rem,4vw,3.5rem)]">
            {title}
          </Reveal>
          <Reveal as="p" delay={100} className="mt-5 max-w-md text-dim">
            {text}
          </Reveal>
        </div>
        <div className="min-w-0">
          <CodeBlock code={code} lang={lang} />
        </div>
      </div>
    </section>
  );
}
