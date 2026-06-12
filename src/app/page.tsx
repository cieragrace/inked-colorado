import Link from 'next/link';
import { FilterBar } from '@/components/FilterBar';
import { Divider } from '@/components/Divider';
import { Spiderweb } from '@/components/Spiderweb';
import {
  getCitiesWithCounts,
  getStats,
  getStylesWithCounts,
} from '@/lib/queries';

export const dynamic = 'force-dynamic';

export default async function HomePage(): Promise<JSX.Element> {
  const [stats, cities, stylesWithCounts] = await Promise.all([
    getStats(),
    getCitiesWithCounts(),
    getStylesWithCounts(),
  ]);

  const topStyles = stylesWithCounts;
  const topCities = [...cities].sort((a, b) => b.count - a.count);

  return (
    <div className="flex flex-col gap-12">
      {/* HERO — moody dark panel, blackletter wordline, faint web in one corner. */}
      <section className="relative overflow-hidden rounded-xl border border-ink-line bg-ink-panel">
        <Spiderweb className="pointer-events-none absolute right-0 top-0 z-0 h-72 w-48 -scale-x-100 text-ink-muted" />
        <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-blood">
            Colorado Tattoo Directory
          </p>
          <h1 className="display max-w-3xl text-4xl leading-[1.08] text-ink-text sm:text-6xl">
            Find a Colorado tattoo artist by the style you actually want.
          </h1>
          <p className="max-w-2xl leading-relaxed text-ink-muted">
            Browse real Colorado studios and search across {stats.styles} distinct
            tattoo styles — from Fine Line and Black &amp; Grey to Japanese,
            Blackwork, and Watercolor.
          </p>

          <FilterBar cities={cities.map((c) => c.city)} layout="home" />
        </div>
      </section>

      <Divider label="Browse by style" />

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-center">
          <Link
            href="/styles"
            className="text-sm text-ink-muted transition-colors hover:text-ink-text"
          >
            All styles →
          </Link>
        </div>
        <ul className="flex flex-wrap justify-center gap-2">
          {topStyles.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/artists?style=${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-line px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-ink-accent hover:text-ink-text"
              >
                {s.name}
                <span className="text-xs text-ink-accentSoft">{s.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Divider label="Browse by city" />

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-center">
          <Link
            href="/cities"
            className="text-sm text-ink-muted transition-colors hover:text-ink-text"
          >
            All cities →
          </Link>
        </div>
        <ul className="flex flex-wrap justify-center gap-2">
          {topCities.map((c) => (
            <li key={c.city}>
              <Link
                href={`/artists?city=${encodeURIComponent(c.city)}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-line px-3 py-1.5 text-sm text-ink-muted transition-colors hover:border-ink-accent hover:text-ink-text"
              >
                {c.city}
                <span className="text-xs text-ink-accentSoft">{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
