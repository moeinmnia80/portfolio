import { useSyncExternalStore } from "react";

/** The look every live example is rendered with. One shared choice per page visit: change it on one example and they all follow. */
export type Prefs = {
  skin: string;
  theme: "dark" | "light";
  dir: "ltr" | "rtl";
  shape: "round" | "sharp";
};

/** `neutral` is the library's default look */
export const skins: [value: string, label: string][] = [
  ["neutral", "Default"],
  ["violet", "Violet"],
  ["glass", "Glass"],
  ["soft", "Soft"],
  ["brutal", "Brutal"],
  ["paper", "Paper"],
];

const DEFAULT: Prefs = { skin: "neutral", theme: "dark", dir: "ltr", shape: "round" };

let current = DEFAULT;
const listeners = new Set<() => void>();

export const setPrefs = (patch: Partial<Prefs>) => {
  current = { ...current, ...patch };
  listeners.forEach((l) => l());
};

export const usePrefs = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
    () => current,
    () => DEFAULT,
  );
