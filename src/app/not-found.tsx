import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-slate-950">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-slate-600">
        The requested page does not exist or may be unavailable.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Return to homepage</Link>
      </Button>
    </section>
  );
}
