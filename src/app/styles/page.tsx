import type { Metadata } from 'next';
import Link from 'next/link';
import { getStylesWithCounts } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'All Tattoo Styles',
  description:
    'Every tattoo style in the Inked Colorado directory, with the number of artists working in each.',
};

export default async function StylesPage(): Promise<JSX.Element> {
  const styles = await getStylesWithCounts();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="display text-3xl">Browse by style</h1>
        <p className="text-sm text-ink-muted">
          {styles.length} styles across the directory.
        </p>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {styles.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/artists?style=${s.slug}`}
              className="flex items-center justify-between rounded-lg border border-ink-line bg-ink-panel px-4 py-3 hover:border-ink-accent"
            >
              <span>{s.name}</span>
              <span className="text-sm text-ink-accentSoft">{s.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
