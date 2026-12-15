import { codeToHtml } from "shiki";

import { entries } from "./registry";
import { Playground } from "./Playground";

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
