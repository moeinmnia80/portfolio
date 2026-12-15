import type { Pkg } from "@/data/packages";

export const STATUS_TONE: Record<Pkg["status"], string> = {
  Released: "text-accent-2 border-accent-2/40",
  "In development": "text-accent border-accent/40",
  Planned: "text-dim border-line",
};
