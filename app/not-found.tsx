import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100dvh] flex-col items-center justify-center px-5 text-center">
      <p className="tabular-nums font-mono text-7xl font-semibold tracking-tight text-ink sm:text-8xl">
        404
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-ink-secondary">
        The page you requested does not exist or has moved. Return home or jump
        straight to the work showcase.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#09090b] transition-all hover:bg-white active:scale-[0.98]"
        >
          <Home className="h-4 w-4" strokeWidth={1.75} />
          Back home
        </Link>
        <Link href="/#automations" className="cta-secondary">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Explore automations
        </Link>
      </div>
    </main>
  );
}
