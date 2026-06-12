import type { Metadata } from 'next';
import Link from 'next/link';
import { ArtistCard } from '@/components/ArtistCard';
import { FilterBar } from '@/components/FilterBar';
import { getArtists, getCitiesWithCounts } from '@/lib/queries';
import { styleNameFromSlug } from '@/lib/styles';

export const dynamic = 'force-dynamic';

function firstParam(v: string | string[] | undefined): string | undefined {
  if (Array.isArray(v)) return v[0];
  return v;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}): Promise<Metadata> {
  const styleSlug = firstParam(searchParams.style);
  const city = firstParam(searchParams.city);
  const styleName = styleSlug ? styleNameFromSlug(styleSlug) : null;

  const bits = [styleName, city].filter(Boolean).join(' in ');
  const title = bits ? `${bits} Tattoo Artists` : 'Browse Tattoo Artists';
  return {
    title,
    description: bits
      ? `Colorado tattoo artists${styleName ? ` working in ${styleName}` : ''}${
          city ? ` near ${city}` : ''
        }.`
      : 'Browse Colorado tattoo artists by style and city.',
  };
}

export default async function ArtistsPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}): Promise<JSX.Element> {
  const styleSlug = firstParam(searchParams.style) ?? '';
  const city = firstParam(searchParams.city) ?? '';
  const styleName = styleSlug ? styleNameFromSlug(styleSlug) : null;

  const [results, cities] = await Promise.all([
    getArtists({ styleSlug: styleSlug || null, city: city || null }),
    getCitiesWithCounts(),
  ]);

  const activeFilters = [styleName, city].filter(Boolean);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="display text-3xl">
          {activeFilters.length ? activeFilters.join(' · ') : 'All artists'}
        </h1>
        <p className="text-sm text-ink-muted">
          {results.length} {results.length === 1 ? 'artist' : 'artists'}
          {(styleSlug || city) && (
            <>
              {' · '}
              <Link href="/artists" className="text-ink-accentSoft hover:underline">
                Clear filters
              </Link>
            </>
          )}
        </p>
      </header>

      <FilterBar
        cities={cities.map((c) => c.city)}
        selectedStyle={styleSlug}
        selectedCity={city}
      />

      {results.length === 0 ? (
        <div className="rounded-lg border border-dashed border-ink-line p-10 text-center">
          <p className="text-ink-text">No artists match those filters.</p>
          <p className="mt-1 text-sm text-ink-muted">
            Try a different style or city, or{' '}
            <Link href="/artists" className="text-ink-accentSoft hover:underline">
              clear the filters
            </Link>
            .
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <li key={a.id}>
              <ArtistCard artist={a} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
