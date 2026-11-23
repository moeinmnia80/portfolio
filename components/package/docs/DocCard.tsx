import Link from "next/link";

/** One card of the docs index: where it goes, what it is, one line about it. */
export function DocCard({
  href,
  index,
  kind,
  title,
  text,
  cta = "Read →",
}: {
  href: string;
  index: number;
  kind: string;
  title: string;
  text: string;
  cta?: string;
}) {
  return (
    <li className="doc-card bg-ink">
      <Link href={href} className="group block h-full p-6 transition hover:bg-panel">
        <span className="label text-accent">
          {String(index + 1).padStart(2, "0")} · {kind}
        </span>
        <span className="mt-3 block text-2xl font-semibold tracking-tight">{title}</span>
        <span className="mt-2 block text-sm text-dim">{text}</span>
        <span aria-hidden="true" className="label mt-4 block text-accent transition group-hover:translate-x-1">
          {cta}
        </span>
      </Link>
    </li>
  );
}
