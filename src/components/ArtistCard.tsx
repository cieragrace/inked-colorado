import Link from 'next/link';
import type { ArtistCard as ArtistCardData } from '@/lib/queries';
import { Avatar } from './Avatar';

export function ArtistCard({ artist }: { artist: ArtistCardData }): JSX.Element {
  return (
    <article className="group flex flex-col gap-3 rounded-lg border border-ink-line bg-ink-panel p-5 transition-colors hover:border-ink-accent">
      <div className="flex items-center gap-3">
        <Avatar name={artist.name} />
        <div className="min-w-0">
          <h3 className="display truncate text-lg leading-tight">
            <Link href={`/artists/${artist.slug}`} className="hover:text-ink-accentSoft">
              {artist.name}
            </Link>
          </h3>
          <p className="truncate text-sm text-ink-muted">
            <Link href={`/shops/${artist.shopSlug}`} className="hover:text-ink-text">
              {artist.shopName}
            </Link>{' '}
            · {artist.city}
          </p>
        </div>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {artist.styles.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/artists?style=${s.slug}`}
              className="inline-flex rounded-full border border-ink-line bg-ink-panel2 px-2.5 py-0.5 text-xs text-ink-text/90 hover:border-ink-accent hover:text-ink-accentSoft"
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
