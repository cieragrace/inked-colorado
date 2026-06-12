import { slugify } from './slug';

/** Fixed style taxonomy — the searchable feature. Order is intentional. */
export const STYLE_TAXONOMY = [
  'American Traditional',
  'Neo-Traditional',
  'Fine Line',
  'Black & Grey',
  'Realism',
  'Portrait',
  'Blackwork',
  'Japanese',
  'Color',
  'Watercolor',
  'Geometric',
  'Dotwork',
  'Lettering / Script',
  'Illustrative',
  'Minimalist',
  'Floral / Botanical',
  'Anime',
  'Surrealism',
  'Ornamental',
  'Tribal',
] as const;

export type StyleName = (typeof STYLE_TAXONOMY)[number];

export interface StyleDef {
  id: string;
  slug: string;
  name: StyleName;
}

export const STYLE_DEFS: StyleDef[] = STYLE_TAXONOMY.map((name, i) => ({
  id: `style_${String(i + 1).padStart(2, '0')}`,
  slug: slugify(name),
  name,
}));

const SLUG_TO_NAME = new Map(STYLE_DEFS.map((s) => [s.slug, s.name]));

export function styleNameFromSlug(slug: string): StyleName | null {
  return SLUG_TO_NAME.get(slug) ?? null;
}
