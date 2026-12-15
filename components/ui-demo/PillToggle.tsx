import { pill } from "./pill";

interface Props<T> {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
}

export function Toggle<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={pill(value === v)}>
          {text}
        </button>
      ))}
    </div>
  );
}

