import { Reveal } from "@moeinmnia/motion/react";

import type { Block, DocSection } from "@/data/docs";
import { CodeBlock } from "@/components/CodeBlock";
import { DemoFrame } from "@/components/ui-demo/DemoFrame";
import { uiExamples } from "@/data/docs/ui-examples.generated";

import { widgets } from "./widgets";

/** `like this` inside a string becomes <code> */
export const inline = (text: string) =>
  text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="border border-line bg-panel px-1.5 py-0.5 font-mono text-[0.85em] text-paper">
        {part}
      </code>
    ) : (
      part
    ),
  );

async function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="max-w-3xl leading-relaxed text-dim">{inline(b.text)}</p>;
    case "h3":
      return <h3 className="text-xl font-semibold tracking-tight">{b.text}</h3>;
    case "code":
      return <CodeBlock code={b.code} lang={b.lang ?? "tsx"} />;
    case "list":
      return (
        <ul className="grid max-w-3xl gap-2 text-dim">
          {b.items.map((it) => (
            <li key={it} className="flex gap-3 leading-relaxed">
              <span aria-hidden="true" className="mt-2 block size-1.5 shrink-0 bg-accent" />
              <span>{inline(it)}</span>
            </li>
          ))}
        </ul>
      );
    case "note":
      return (
        <p className="max-w-3xl border-l-2 border-accent bg-panel px-4 py-3 text-sm text-paper/90">{inline(b.text)}</p>
      );
    case "api": {
      const head = b.head ?? ["Name", "Type", "Default", "Description"];
      const show = head.map((h) => h !== "");
      return (
        <div className="overflow-x-auto border border-line">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <caption className="sr-only">{b.caption ?? "Options"}</caption>
            <thead>
              <tr className="label border-b border-line bg-panel text-dim">
                {head.map((h, i) =>
                  show[i] ? (
                    <th key={i} scope="col" className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  ) : null,
                )}
              </tr>
            </thead>
            <tbody>
              {b.rows.map(([name, type, def, desc], r) => (
                <tr key={`${name}-${r}`} className="border-b border-line last:border-0 align-top">
                  <th scope="row" className="px-4 py-3 font-mono font-normal text-accent">
                    {name}
                  </th>
                  {show[1] && <td className="px-4 py-3 font-mono text-xs text-paper/80">{type}</td>}
                  {show[2] && <td className="px-4 py-3 font-mono text-xs text-dim">{def}</td>}
                  {show[3] && <td className="px-4 py-3 text-dim">{inline(desc)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "demo": {
      const code = uiExamples[b.id];
      if (!code) throw new Error(`Missing live example: ${b.id}`);
      return (
        <div className="grid min-w-0 gap-3">
          {b.title && <h3 className="text-xl font-semibold tracking-tight">{b.title}</h3>}
          {b.text && <p className="max-w-3xl leading-relaxed text-dim">{inline(b.text)}</p>}
          <DemoFrame id={b.id} code={<CodeBlock code={code} lang="tsx" />} />
        </div>
      );
    }
    case "widget": {
      return (
        <div className="grid min-w-0 gap-3">
          {b.title && <h3 className="text-xl font-semibold tracking-tight">{b.title}</h3>}
          {b.text && <p className="max-w-3xl leading-relaxed text-dim">{inline(b.text)}</p>}
          {widgets[b.id]()}
        </div>
      );
    }
  }
}

export function DocSections({ sections }: { sections: DocSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} data-section={s.title} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 border-t border-line py-10">
          <Reveal as="h2" id={`${s.id}-h`} className="text-3xl font-semibold tracking-tight">
            {s.title}
          </Reveal>
          <div className="mt-6 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5">
            {s.blocks.map((b, i) => (
              <Reveal key={i} delay={Math.min(i, 4) * 60}>
                <BlockView b={b} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
