export const ABOUT_PORTRAIT = {
  src: "/poster.png",
  alt: "Portrait of Moein Mohammadnia, looking to the side",
  width: 864,
  height: 1184,
  sizes: "(min-width: 1024px) 42vw, 100vw",
  watermark: "MOEIN",
} as const;

export type AboutFact = {
  id: string;
  text: string;
} & (
  | { kind: "count"; to: number; unit: string }
  | { kind: "text"; big: string }
);

export const ABOUT_FACTS: readonly AboutFact[] = [
  {
    id: "experience",
    kind: "count",
    to: 2,
    unit: "years",
    text: "Professional experience in a Science and Technology Park",
  },
  {
    id: "frontend",
    kind: "text",
    big: "React · Next · TS",
    text: "Core stack, clean and DRY",
  },
];

export const ABOUT_FOCUS_LABEL = "Currently deep into AI";
