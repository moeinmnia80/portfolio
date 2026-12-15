import type { SkillGroup } from "@/data/site";

interface SkillPanelProps {
  group: SkillGroup;
  index: number;
  isActive: boolean;
  pinned: boolean;
}

/** One full-screen group. When pinned, all panels share one grid cell and only the active one shows. */
export function SkillPanel({ group, index, isActive, pinned }: SkillPanelProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      id={`skill-${group.id}`}
      aria-label={group.title}
      data-on={isActive || !pinned}
      className={`skill-panel relative flex flex-col justify-center overflow-hidden ${
        pinned ? "col-start-1 row-start-1 h-full" : "bg-ink py-12"
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[4vw] top-1/2 -translate-y-1/2 select-none text-[clamp(12rem,32vw,30rem)] font-semibold leading-none tracking-tighter text-transparent"
        style={{ WebkitTextStroke: "1px var(--line)" }}
      >
        {number}
      </span>
      <div className="wrap relative">
        <h3
          className="skill-in text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-tighter"
          style={{ ["--d" as string]: "0ms" }}
        >
          {group.title}
        </h3>
        <p
          className="skill-in mt-4 max-w-xl text-lg text-dim"
          style={{ ["--d" as string]: "80ms" }}
        >
          {group.blurb}
        </p>
        <ul className="mt-8 flex max-w-4xl flex-wrap gap-3">
          {group.items.map((skill, k) => (
            <li
              key={skill.name}
              style={{ ["--d" as string]: `${160 + k * 55}ms` }}
              className={`skill-in px-4 py-3 text-base md:text-lg ${
                skill.familiar
                  ? "border border-dashed border-paper/40 text-paper/75"
                  : "border border-paper/30 text-paper"
              }`}
            >
              {skill.name}
              {skill.familiar && <span className="sr-only"> (familiar)</span>}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
