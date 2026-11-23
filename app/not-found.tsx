import Link from "next/link";

import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell palette="zar">
      <section className="wrap grid min-h-[80svh] place-content-center py-32">
        <p className="label text-accent">404</p>
        <h1 className="h1 mt-4 text-[clamp(2.5rem,8vw,6rem)]">This page does not exist.</h1>
        <Link href="/" className="btn-accent label mt-10 w-fit">
          Back home →
        </Link>
      </section>
    </Shell>
  );
}
