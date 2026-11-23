import type { DocPage } from "./types";

export const uiDocs: DocPage[] = [
  {
    slug: "introduction",
    title: "Introduction",
    group: "Start here",
    lead: "@moeinmnia/ui is planned, and will be built after perfscope. This page records the goals.",
    sections: [
      {
        id: "goals",
        title: "Goals",
        blocks: [
          { t: "list", items: ["Fast: server-component friendly, tiny client code, no runtime styling cost.", "Custom: design tokens and slots, so restyling never means forking a component.", "Accessible: keyboard, focus and screen-reader behavior is tested, not assumed.", "Composable with @moeinmnia/motion for the finishing touches."] },
          { t: "note", text: "Status: planned. There is no code to install yet." },
        ],
      },
    ],
  },
  {
    slug: "roadmap",
    title: "Roadmap",
    group: "Start here",
    lead: "The first components and the order they will arrive in.",
    sections: [
      {
        id: "first",
        title: "First components",
        blocks: [
          { t: "list", items: ["Tokens and theming.", "Button and form controls.", "Dialog, menu and tooltip.", "Tabs and data table.", "Toast and combobox."] },
        ],
      },
    ],
  },
];
