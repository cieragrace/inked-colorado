import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getShopBySlug } from '@/lib/queries';

export const dynamic = 'force-dynamic';

interface Params {
  slug: string;
}

function normalizeUrl(website: string): string {
  return website.startsWith('http') ? website : `https://${website}`;
}

function instagramUrl(handle: string): string {
  return `https://instagram.com/${handle.replace(/^@/, '')}`;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const shop = await getShopBySlug(params.slug);
  if (!shop) return { title: 'Studio not found' };
  return {
    title: `${shop.name} — ${shop.city} Tattoo Studio`,
    description: `${shop.name} is a tattoo studio in ${shop.city}${
      shop.area ? `, ${shop.area}` : ''
    }, Colorado.`,
  };
}

export default async function ShopPage({
  params,
}: {
  params: Params;
}): Promise<JSX.Element> {
  const shop = await getShopBySlug(params.slug);
  if (!shop) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TattooParlor',
    name: shop.name,
    address: {
      '@type': 'PostalAddress',
      addressLocality: shop.city,
      addressRegion: 'CO',
      addressCountry: 'US',
    },
    ...(shop.website ? { url: normalizeUrl(shop.website) } : {}),
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <script
        type="application/ld+json"
        // JSON-LD content is server-generated from our own DB, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <Link href="/cities" className="hover:text-ink-text">
          Cities
        </Link>{' '}
        <span aria-hidden="true">/</span> {shop.city}
      </nav>

      <header className="flex flex-col gap-2">
        <h1 className="display text-3xl">{shop.name}</h1>
        <p className="text-ink-muted">
          {shop.city}
          {shop.area ? ` · ${shop.area}` : ''} · Colorado
        </p>
        <div className="mt-2 flex flex-wrap gap-3 text-sm">
          {shop.website && (
            <a
              href={normalizeUrl(shop.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-ink-line px-3 py-1.5 text-ink-text hover:border-ink-accent"
            >
              {shop.website} ↗
            </a>
          )}
          {shop.instagram && (
            <a
              href={instagramUrl(shop.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-ink-line px-3 py-1.5 text-ink-text hover:border-ink-accent"
            >
              {shop.instagram} ↗
            </a>
          )}
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium uppercase tracking-wide text-ink-muted">
          Artists at this studio
        </h2>
        <ul className="flex flex-col divide-y divide-ink-line rounded-lg border border-ink-line">
          {shop.artists.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/artists/${a.slug}`}
                className="block px-4 py-3 hover:bg-ink-panel"
              >
                {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="rounded-md border border-ink-line bg-ink-panel p-3 text-xs text-ink-muted">
        Studio location is real. Listed artists are fictional sample data.
      </p>
    </div>
  );
}
