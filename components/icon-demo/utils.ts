/** Small helpers shared by the icon browser, the gallery, the dialog and the playground. */

/** `AddCircle` / "add circle" -> `add-circle`: the form the catalog uses for slugs, so search matches either */
export const kebab = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** a toggle button of the demo toolbars */
export const pill = (on: boolean) =>
  `border px-2.5 py-1 text-xs transition ${on ? "border-accent text-accent" : "border-line text-dim hover:text-paper"}`;

/**
 * The raw SVG of a rendered icon, as a person would paste it into a file: the React-only attributes are dropped,
 * the size is the one asked for, and the markup is split one element per line.
 */
export function rawSvg(svg: SVGSVGElement | null | undefined, size = 24) {
  if (!svg) return null;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  for (const attr of ["aria-hidden", "focusable", "class", "style"]) copy.removeAttribute(attr);
  copy.setAttribute("width", String(size));
  copy.setAttribute("height", String(size));
  // the DOM serializes every <path> as <path ...></path>; a standalone file reads better self-closed
  return copy.outerHTML
    .replace(/><\/path>/g, "/>")
    .replace(/></g, ">\n  <")
    .replace(/\n {2}<\/svg>$/, "\n</svg>");
}

/** Saves text as a file through a temporary link. */
export function downloadSvg(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // the click has started the download by the time this runs
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
