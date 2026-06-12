import Link from 'next/link';

export default function NotFound(): JSX.Element {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <h1 className="display text-4xl">Not found</h1>
      <p className="text-ink-muted">
        That page doesn&apos;t exist. Try browsing artists by style or city.
      </p>
      <Link
        href="/"
        className="rounded-md border border-ink-oxblood bg-ink-oxblood px-5 py-2 text-sm font-semibold uppercase tracking-wide text-ink-text transition-colors hover:bg-ink-oxbloodHi"
      >
        Back home
      </Link>
    </div>
  );
}
