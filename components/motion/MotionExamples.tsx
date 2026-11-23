import { codeToHtml } from "shiki";

import { Playground } from "./Playground";
import { entries } from "./registry";

/** The live examples of @moeinmnia/motion. Code is highlighted on the server, the demos run on the client. */
export async function MotionExamples() {
  const items = await Promise.all(
    entries.map(async (e) => ({
      ...e,
      html: await codeToHtml(e.code, { lang: "tsx", theme: "github-dark-default" }),
    })),
  );
  return <Playground items={items} />;
}
