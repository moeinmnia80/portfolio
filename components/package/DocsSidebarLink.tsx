import Link from "next/link";

interface Props {
  href: string;
  title: string;
  active: boolean;
}

export function DocsSidebarLink({ href, title, active }: Props) {
  const state = active ? "border-accent text-accent" : "border-transparent text-paper/80 hover:border-paper/40 hover:text-paper";

  return (
    <li>
      <Link href={href} aria-current={active ? "page" : undefined} className={`-ml-px block border-l py-2 pl-4 text-sm transition ${state}`}>
        {title}
      </Link>
    </li>
  );
}
