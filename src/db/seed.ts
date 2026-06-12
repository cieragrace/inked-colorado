import { db, libsql } from './client';
import { artistStyles, artists, shops, styles } from './schema';
import { parseShops } from './parse-shops';
import { generateArtist } from '../lib/generate';
import { slugify, uniqueSlug } from '../lib/slug';
import { STYLE_DEFS } from '../lib/styles';

const ARTISTS_PER_SHOP = 3;

const styleIdByName = new Map(STYLE_DEFS.map((s) => [s.name, s.id]));

async function main(): Promise<void> {
  const parsed = parseShops();
  console.log(`[seed] parsed ${parsed.length} shops from data/shops.txt`);

  // Wipe (child tables first for FK safety).
  await db.delete(artistStyles);
  await db.delete(artists);
  await db.delete(shops);
  await db.delete(styles);

  // Styles taxonomy.
  await db.insert(styles).values(
    STYLE_DEFS.map((s) => ({ id: s.id, slug: s.slug, name: s.name }))
  );

  const shopSlugs = new Set<string>();
  const artistSlugs = new Set<string>();

  const shopRows: (typeof shops.$inferInsert)[] = [];
  const artistRows: (typeof artists.$inferInsert)[] = [];
  const joinRows: (typeof artistStyles.$inferInsert)[] = [];

  parsed.forEach((p, shopIndex) => {
    const shopId = `shop_${String(shopIndex + 1).padStart(3, '0')}`;
    const shopSlug = uniqueSlug(slugify(p.name), shopSlugs);

    shopRows.push({
      id: shopId,
      slug: shopSlug,
      name: p.name,
      city: p.city,
      area: p.area,
      website: p.website,
      instagram: p.instagram,
    });

    for (let i = 0; i < ARTISTS_PER_SHOP; i += 1) {
      const seedStr = `${shopSlug}#${i}`;
      const gen = generateArtist(seedStr, p.city);
      const artistId = `artist_${String(shopIndex + 1).padStart(3, '0')}_${i + 1}`;
      const artistSlug = uniqueSlug(slugify(gen.name), artistSlugs);

      artistRows.push({
        id: artistId,
        slug: artistSlug,
        shopId,
        name: gen.name,
        bio: gen.bio,
        yearsExperience: gen.yearsExperience,
      });

      for (const styleName of gen.styleNames) {
        const styleId = styleIdByName.get(styleName);
        if (styleId) joinRows.push({ artistId, styleId });
      }
    }
  });

  // Batch inserts (chunked to stay under SQLite variable limits).
  await insertChunked(shopRows, (rows) => db.insert(shops).values(rows));
  await insertChunked(artistRows, (rows) => db.insert(artists).values(rows));
  await insertChunked(joinRows, (rows) => db.insert(artistStyles).values(rows));

  console.log(
    `[seed] inserted ${shopRows.length} shops · ${artistRows.length} artists · ` +
      `${STYLE_DEFS.length} styles · ${joinRows.length} style assignments`
  );
  libsql.close();
}

async function insertChunked<T>(
  rows: T[],
  fn: (chunk: T[]) => Promise<unknown>,
  size = 100
): Promise<void> {
  for (let i = 0; i < rows.length; i += size) {
    await fn(rows.slice(i, i + size));
  }
}

main().catch((err: unknown) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});
