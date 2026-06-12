import type { Metadata } from 'next';
import Link from 'next/link';
import { getCitiesWithCounts } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'All Cities',
  description:
    'Colorado cities in the Inked Colorado tattoo directory, with the number of studios in each.',
};

export default async function CitiesPage(): Promise<JSX.Element> {
  const cities = await getCitiesWithCounts();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="display text-3xl">Browse by city</h1>
        <p className="text-sm text-ink-muted">
          {cities.length} Colorado cities with studios.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((c) => (
          <li key={c.city}>
            <Link
              href={`/artists?city=${encodeURIComponent(c.city)}`}
              className="flex items-center justify-between rounded-lg border border-ink-line bg-ink-panel px-4 py-3 hover:border-ink-accent"
            >
              <span>{c.city}</span>
              <span className="text-sm text-ink-accentSoft">
                {c.count} {c.count === 1 ? 'studio' : 'studios'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
