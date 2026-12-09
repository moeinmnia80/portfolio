import { codeToHtml } from "shiki";

import { CopyButton } from "./CopyButton";

/** Highlighted on the server at build time: zero highlighter JS in the browser. */
export async function CodeBlock({
  code,
  lang = "tsx",
}: {
  code: string;
  lang?: string;
}) {
  const html = await codeToHtml(code, { lang, theme: "github-dark-default" });
  return (
    <div className="min-w-0 border border-line bg-black/40">
      <div className="code" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="flex items-center justify-between border-t border-line">
        <span className="label px-5 text-dim">
          {lang === "tsx" ? "React" : lang}
        </span>
        <CopyButton text={code} />
      </div>
    </div>
  );
}
