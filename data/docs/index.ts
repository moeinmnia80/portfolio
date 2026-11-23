import { motionDocs } from "./motion";
import { perfscopeDocs } from "./perfscope";
import type { DocPage } from "./types";
import { uiDocs } from "./ui";

const docs: Record<string, DocPage[]> = {
  motion: motionDocs,
  perfscope: perfscopeDocs,
  ui: uiDocs,
};

export const getDocs = (slug: string): DocPage[] => docs[slug] ?? [];
export type { Block, DocPage, DocSection } from "./types";
