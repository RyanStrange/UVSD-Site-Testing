import Link from "next/link";

// The body of the 404 page, used by both app/(site)/not-found.tsx (a mission
// slug that doesn't exist) and app/global-not-found.tsx (any unknown address).
export function NotFoundContent() {
  return (
    <main className="flex min-h-[70vh] items-center bg-slate-950 px-6 pb-20 pt-36 text-white md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-3xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">Error 404</p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Lost in orbit.</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
          We couldn&apos;t find the page you were looking for. It may have moved, or the link may be
          mistyped.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center bg-sky-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-sky-800"
          >
            Back to home
          </Link>
          <Link
            href="/missions"
            className="inline-flex items-center border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white"
          >
            Explore missions
          </Link>
        </div>
      </div>
    </main>
  );
}
