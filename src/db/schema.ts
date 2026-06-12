import { sql } from 'drizzle-orm';
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
} from 'drizzle-orm/sqlite-core';

export const shops = sqliteTable(
  'shops',
  {
    id: text('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    name: text('name').notNull(),
    city: text('city').notNull(),
    area: text('area'),
    website: text('website'),
    instagram: text('instagram'),
  },
  (t) => ({
    cityIdx: index('shops_city_idx').on(t.city),
  })
);

export const artists = sqliteTable(
  'artists',
  {
    id: text('id').primaryKey(),
    slug: text('slug').notNull().unique(),
    shopId: text('shop_id')
      .notNull()
      .references(() => shops.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    bio: text('bio').notNull(),
    yearsExperience: integer('years_experience').notNull(),
  },
  (t) => ({
    shopIdx: index('artists_shop_idx').on(t.shopId),
  })
);

export const styles = sqliteTable('styles', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
});

export const artistStyles = sqliteTable(
  'artist_styles',
  {
    artistId: text('artist_id')
      .notNull()
      .references(() => artists.id, { onDelete: 'cascade' }),
    styleId: text('style_id')
      .notNull()
      .references(() => styles.id, { onDelete: 'cascade' }),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.artistId, t.styleId] }),
    styleIdx: index('artist_styles_style_idx').on(t.styleId),
    artistIdx: index('artist_styles_artist_idx').on(t.artistId),
  })
);

export type Shop = typeof shops.$inferSelect;
export type Artist = typeof artists.$inferSelect;
export type Style = typeof styles.$inferSelect;

export const SCHEMA_TOUCH = sql`1`;
