/**
 * Illustrated previews of the projects, drawn with plain markup. Colors come from the surrounding
 * data-palette, so each project is previewed in its own palette. Decorative (aria-hidden).
 */

const Chrome = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div aria-hidden="true" className="pj-stage overflow-hidden border border-line bg-ink shadow-2xl">
    <div className="flex items-center gap-3 border-b border-line bg-panel px-3 py-2.5">
      <span className="flex gap-1.5">
        <i className="block size-2.5 rounded-full bg-accent" />
        <i className="block size-2.5 rounded-full bg-accent-2" />
        <i className="block size-2.5 rounded-full bg-paper/40" />
      </span>
      <span className="mx-auto w-3/5 truncate border border-line bg-ink px-3 py-1 text-center font-mono text-[10px] text-dim">
        {url}
      </span>
    </div>
    {children}
  </div>
);

const posterTint = (i: number) => {
  const mix = [70, 42, 58, 30, 64][i % 5]!;
  const from = i % 2 ? "var(--accent-2)" : "var(--accent)";
  return `linear-gradient(165deg, color-mix(in srgb, ${from} ${mix}%, var(--ink)), color-mix(in srgb, ${from} 12%, var(--panel)))`;
};

export function CinmaxArt() {
  return (
    <Chrome url="cinmax-movies.vercel.app">
      <div className="relative h-36 overflow-hidden bg-linear-to-br from-accent/45 via-panel to-ink p-5 sm:h-44">
        <span className="label text-[10px] text-accent">Now streaming</span>
        <div className="mt-3 h-4 w-3/5 bg-paper/90" />
        <div className="mt-2 h-2 w-2/5 bg-paper/40" />
        <div className="mt-2 h-2 w-1/3 bg-paper/25" />
        <span className="absolute bottom-5 right-6 grid size-12 place-items-center rounded-full bg-accent text-on-accent shadow-lg">
          <i className="ml-1 block border-y-[7px] border-l-[12px] border-y-transparent border-l-current" />
        </span>
      </div>
      <div className="grid grid-cols-5 gap-2 p-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="pj-poster" style={{ ["--i" as string]: i }}>
            <div className="aspect-[2/3]" style={{ background: posterTint(i) }} />
            <div className="mt-1.5 h-1.5 w-4/5 bg-paper/50" />
          </div>
        ))}
      </div>
    </Chrome>
  );
}

export function WarehouseArt() {
  const bars = [38, 62, 45, 80, 56, 92, 68, 74];
  return (
    <Chrome url="warehouse-markist.vercel.app">
      <div className="grid grid-cols-[3.2rem_1fr] sm:grid-cols-[4.5rem_1fr]">
        <div className="grid content-start gap-2 border-r border-line bg-panel p-2 sm:p-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`h-6 ${i === 1 ? "bg-accent" : "bg-paper/15"}`} />
          ))}
        </div>
        <div className="grid gap-3 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Stock", "12.4k"],
              ["In transit", "318"],
              ["Alerts", "7"],
            ].map(([k, v], i) => (
              <div key={k} className="border border-line bg-panel p-2">
                <p className="font-mono text-[9px] uppercase tracking-wider text-dim">{k}</p>
                <p className={`mt-1 text-lg font-semibold ${i === 2 ? "text-accent" : ""}`}>{v}</p>
              </div>
            ))}
          </div>
          <div className="flex h-24 items-end gap-1.5 border border-line bg-panel p-2 sm:h-28">
            {bars.map((h, i) => (
              <div
                key={i}
                className="pj-bar flex-1 bg-linear-to-t from-accent/40 to-accent"
                style={{ height: `${h}%`, ["--i" as string]: i }}
              />
            ))}
          </div>
          {[0, 1, 2].map((r) => (
            <div key={r} className="grid grid-cols-[1fr_2fr_1fr] items-center gap-3 border-b border-line pb-2">
              <div className="h-2 bg-paper/50" />
              <div className="h-2 bg-paper/20" />
              <div className={`h-2 ${r === 0 ? "bg-accent-2" : "bg-paper/30"}`} />
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}
