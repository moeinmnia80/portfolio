import Link from "next/link";

interface Page {
  slug: string;
  title: string;
}

interface Props {
  base: string;
  prev?: Page;
  next?: Page;
}

export function DocPager({ base, prev, next }: Props) {
  return (
      <nav aria-label="Previous and next page" className="mt-6 grid gap-px bg-line sm:grid-cols-2">
        {prev ? (
          <Link href={`${base}/${prev.slug}`} className="bg-ink p-5 transition hover:bg-panel">
            <span className="label text-dim">← Previous</span>
            <span className="mt-1 block text-lg font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span className="hidden bg-ink sm:block" />
        )}
        {next && (
          <Link href={`${base}/${next.slug}`} className="bg-ink p-5 text-right transition hover:bg-panel">
            <span className="label text-dim">Next →</span>
            <span className="mt-1 block text-lg font-semibold">{next.title}</span>
          </Link>
        )}
      </nav>
  );
}
