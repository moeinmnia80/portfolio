interface Props {
  index: number;
  title: string;
  text: string;
}

export function StrengthCard({ index, title, text }: Props) {
  return (
    <article className="strength bg-ink p-6 md:p-7">
      <span className="label text-accent">0{index + 1}</span>
      <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-dim">{text}</p>
    </article>
  );
}
