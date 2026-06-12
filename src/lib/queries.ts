import { and, asc, eq, sql } from 'drizzle-orm';
import { db } from '@/db/client';
import { artistStyles, artists, shops, styles } from '@/db/schema';

export interface ArtistCard {
  id: string;
  slug: string;
  name: string;
  shopName: string;
  shopSlug: string;
  city: string;
  styles: { name: string; slug: string }[];
}

export interface ArtistDetail extends ArtistCard {
  bio: string;
  yearsExperience: number;
}

/** Group flat (artist x style) rows into ArtistCard[] preserving order. */
function groupArtistStyles(
  rows: {
    id: string;
    slug: string;
    name: string;
    shopName: string;
    shopSlug: string;
    city: string;
    styleName: string | null;
    styleSlug: string | null;
  }[]
): ArtistCard[] {
  const map = new Map<string, ArtistCard>();
  const order: string[] = [];
  for (const r of rows) {
    let card = map.get(r.id);
    if (!card) {
      card = {
        id: r.id,
        slug: r.slug,
        name: r.name,
        shopName: r.shopName,
        shopSlug: r.shopSlug,
        city: r.city,
        styles: [],
      };
      map.set(r.id, card);
      order.push(r.id);
    }
    if (r.styleSlug && r.styleName && !card.styles.some((s) => s.slug === r.styleSlug)) {
      card.styles.push({ name: r.styleName, slug: r.styleSlug });
    }
  }
  return order.map((id) => map.get(id) as ArtistCard);
}

export interface ArtistFilter {
  styleSlug?: string | null;
  city?: string | null;
}

/**
 * Server-side filtered artist list. Filtering by style is a clean indexed join
 * against the normalized artist_styles table.
 */
export async function getArtists(filter: ArtistFilter = {}): Promise<ArtistCard[]> {
  // Determine which artists match the (optional) style + city filters.
  const conditions = [];
  if (filter.city) conditions.push(eq(shops.city, filter.city));

  let matchingIds: string[] | null = null;
  if (filter.styleSlug) {
    const matched = await db
      .select({ artistId: artistStyles.artistId })
      .from(artistStyles)
      .innerJoin(styles, eq(styles.id, artistStyles.styleId))
      .where(eq(styles.slug, filter.styleSlug));
    matchingIds = matched.map((m) => m.artistId);
    if (matchingIds.length === 0) return [];
  }

  if (matchingIds) {
    conditions.push(
      sql`${artists.id} IN (${sql.join(
        matchingIds.map((id) => sql`${id}`),
        sql`, `
      )})`
    );
  }

  const rows = await db
    .select({
      id: artists.id,
      slug: artists.slug,
      name: artists.name,
      shopName: shops.name,
      shopSlug: shops.slug,
      city: shops.city,
      styleName: styles.name,
      styleSlug: styles.slug,
    })
    .from(artists)
    .innerJoin(shops, eq(shops.id, artists.shopId))
    .leftJoin(artistStyles, eq(artistStyles.artistId, artists.id))
    .leftJoin(styles, eq(styles.id, artistStyles.styleId))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(asc(artists.name));

  return groupArtistStyles(rows);
}

export async function getArtistBySlug(slug: string): Promise<ArtistDetail | null> {
  const rows = await db
    .select({
      id: artists.id,
      slug: artists.slug,
      name: artists.name,
      bio: artists.bio,
      yearsExperience: artists.yearsExperience,
      shopName: shops.name,
      shopSlug: shops.slug,
      city: shops.city,
      styleName: styles.name,
      styleSlug: styles.slug,
    })
    .from(artists)
    .innerJoin(shops, eq(shops.id, artists.shopId))
    .leftJoin(artistStyles, eq(artistStyles.artistId, artists.id))
    .leftJoin(styles, eq(styles.id, artistStyles.styleId))
    .where(eq(artists.slug, slug))
    .orderBy(asc(styles.name));

  if (rows.length === 0) return null;
  const first = rows[0]!;
  const card = groupArtistStyles(rows)[0]!;
  return {
    ...card,
    bio: first.bio,
    yearsExperience: first.yearsExperience,
  };
}

export interface ShopDetail {
  id: string;
  slug: string;
  name: string;
  city: string;
  area: string | null;
  website: string | null;
  instagram: string | null;
  artists: { slug: string; name: string }[];
}

export async function getShopBySlug(slug: string): Promise<ShopDetail | null> {
  const shopRows = await db.select().from(shops).where(eq(shops.slug, slug)).limit(1);
  const shop = shopRows[0];
  if (!shop) return null;

  const shopArtists = await db
    .select({ slug: artists.slug, name: artists.name })
    .from(artists)
    .where(eq(artists.shopId, shop.id))
    .orderBy(asc(artists.name));

  return { ...shop, artists: shopArtists };
}

export async function getAllShopSlugs(): Promise<string[]> {
  const rows = await db.select({ slug: shops.slug }).from(shops);
  return rows.map((r) => r.slug);
}

export async function getAllArtistSlugs(): Promise<string[]> {
  const rows = await db.select({ slug: artists.slug }).from(artists);
  return rows.map((r) => r.slug);
}

export interface CityCount {
  city: string;
  count: number;
}

export async function getCitiesWithCounts(): Promise<CityCount[]> {
  const rows = await db
    .select({ city: shops.city, count: sql<number>`count(*)` })
    .from(shops)
    .groupBy(shops.city)
    .orderBy(asc(shops.city));
  return rows;
}

export interface StyleCount {
  name: string;
  slug: string;
  count: number;
}

export async function getStylesWithCounts(): Promise<StyleCount[]> {
  const rows = await db
    .select({
      name: styles.name,
      slug: styles.slug,
      count: sql<number>`count(${artistStyles.artistId})`,
    })
    .from(styles)
    .leftJoin(artistStyles, eq(artistStyles.styleId, styles.id))
    .groupBy(styles.id)
    .orderBy(asc(styles.name));
  return rows;
}

export interface DirectoryStats {
  artists: number;
  shops: number;
  styles: number;
  cities: number;
}

export async function getStats(): Promise<DirectoryStats> {
  const [a] = await db.select({ c: sql<number>`count(*)` }).from(artists);
  const [s] = await db.select({ c: sql<number>`count(*)` }).from(shops);
  const [st] = await db.select({ c: sql<number>`count(*)` }).from(styles);
  const [ci] = await db
    .select({ c: sql<number>`count(distinct ${shops.city})` })
    .from(shops);
  return {
    artists: a?.c ?? 0,
    shops: s?.c ?? 0,
    styles: st?.c ?? 0,
    cities: ci?.c ?? 0,
  };
}
