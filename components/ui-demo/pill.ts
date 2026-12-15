export const pill = (on: boolean) =>
  `border px-2.5 py-1 text-xs transition ${
    on ? "border-accent text-accent" : "border-line text-dim hover:text-paper"
  }`;
