import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Avatar } from '@/components/Avatar';
import { StyleChip } from '@/components/StyleChip';
import { getArtistBySlug } from '@/lib/queries';

export const dynamic = 'force-dynamic';

interface Params {
  slug: string;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const artist = await getArtistBySlug(params.slug);
  if (!artist) return { title: 'Artist not found' };
  const styleList = artist.styles.map((s) => s.name).join(', ');
  return {
    title: `${artist.name} — ${artist.city} Tattoo Artist`,
    description: `${artist.name} at ${artist.shopName} in ${artist.city}. Styles: ${styleList}.`,
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Params;
}): Promise<JSX.Element> {
  const artist = await getArtistBySlug(params.slug);
  if (!artist) notFound();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <Link href="/artists" className="hover:text-ink-text">
          Artists
        </Link>{' '}
        <span aria-hidden="true">/</span> {artist.name}
      </nav>

      <header className="flex items-center gap-4">
        <Avatar name={artist.name} />
        <div>
          <h1 className="display text-3xl">{artist.name}</h1>
          <p className="text-ink-muted">
            <Link
              href={`/shops/${artist.shopSlug}`}
              className="hover:text-ink-text"
            >
              {artist.shopName}
            </Link>{' '}
            · {artist.city} ·{' '}
            <span className="text-ink-text">{artist.yearsExperience} yrs</span>{' '}
            experience
          </p>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
          Styles
        </h2>
        <ul className="flex flex-wrap gap-2">
          {artist.styles.map((s) => (
            <li key={s.slug}>
              <StyleChip name={s.name} slug={s.slug} />
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
          About
        </h2>
        <p className="leading-relaxed text-ink-text">{artist.bio}</p>
      </section>

      <p className="rounded-md border border-ink-line bg-ink-panel p-3 text-xs text-ink-muted">
        This is a fictional sample profile for demonstration. The studio location
        is real; the artist is not.
      </p>
    </div>
  );
}
