import { STYLE_TAXONOMY, type StyleName } from './styles';

/**
 * Deterministic data generation for fictional sample artists.
 * Everything is seeded from a stable string (shop slug + artist index),
 * so re-running the seed yields identical data.
 */

// --- Deterministic PRNG (mulberry32 over a hashed string seed) ---
function hashStringToSeed(str: string): number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}

export function makeRng(seedStr: string): () => number {
  let a = hashStringToSeed(seedStr);
  return function rng(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)] as T;
}

function intBetween(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

// --- Name pools (wide variety; fictional) ---
const FIRST_NAMES = [
  'Mara', 'Diego', 'Sloane', 'Priya', 'Wren', 'Marcus', 'Junko', 'Ezra',
  'Tamara', 'Cole', 'Imani', 'Rafael', 'Nadia', 'Quinn', 'Soren', 'Lucia',
  'Dmitri', 'Asha', 'Felix', 'Roman', 'Camille', 'Hugo', 'Sage', 'Noor',
  'Theo', 'Vera', 'Kai', 'Lenore', 'Orson', 'Bianca', 'Mateo', 'Greta',
  'Dax', 'Selah', 'Ronan', 'Pia', 'Cyrus', 'Maple', 'Idris', 'Tova',
  'August', 'Reza', 'Lula', 'Beck', 'Esme', 'Niko', 'Wynne', 'Saul',
  'Cleo', 'Hank', 'Indra', 'Otis',
] as const;

const LAST_NAMES = [
  'Vance', 'Okafor', 'Reyes', 'Lindqvist', 'Bauer', 'Castellano', 'Nakamura',
  'Halloran', 'Petrov', 'Okonkwo', 'Sandoval', 'Whitfield', 'Aziz', 'Brennan',
  'Delacroix', 'Mendoza', 'Karlsson', 'Ferreira', 'Ashworth', 'Yoon',
  'Calloway', 'Rosenthal', 'Marchetti', 'Singh', 'Lockwood', 'Estrada',
  'Novak', 'Bellamy', 'Garrett', 'Ibarra', 'Fontaine', 'Maddox', 'Quill',
  'Salazar', 'Thorne', 'Dubois', 'Holloway', 'Rios', 'Kessler', 'Amara',
  'Voss', 'Castle', 'Penrose', 'Ostrowski', 'Vega', 'Hartley', 'Boone',
  'Cardona', 'Wexler', 'Strand',
] as const;

const BIO_OPENERS = [
  'specializes in',
  'is best known for',
  'builds custom work rooted in',
  'has spent years refining',
  'brings a signature touch to',
  'works primarily in',
];

const BIO_CLOSERS = [
  'and loves collaborating on bespoke pieces.',
  'with an emphasis on bold, lasting linework.',
  'and walks every client through the design process.',
  'while keeping each piece personal to the wearer.',
  'and takes a calm, detail-first approach in the chair.',
  'with a focus on healed-result longevity.',
];

function joinStyles(names: StyleName[]): string {
  if (names.length === 1) return names[0] as string;
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

export interface GeneratedArtist {
  name: string;
  bio: string;
  yearsExperience: number;
  styleNames: StyleName[];
}

/**
 * Generate one deterministic fictional artist.
 * @param seedStr stable seed (e.g. `${shopSlug}#${index}`)
 * @param city used to make the bio mention the city naturally
 */
export function generateArtist(seedStr: string, city: string): GeneratedArtist {
  const rng = makeRng(seedStr);
  const first = pick(rng, FIRST_NAMES);
  const last = pick(rng, LAST_NAMES);
  const name = `${first} ${last}`;

  // 2–4 distinct styles.
  const count = intBetween(rng, 2, 4);
  const chosen = new Set<StyleName>();
  let guard = 0;
  while (chosen.size < count && guard < 200) {
    chosen.add(pick(rng, STYLE_TAXONOMY));
    guard += 1;
  }
  const styleNames = [...chosen];

  const opener = pick(rng, BIO_OPENERS);
  const closer = pick(rng, BIO_CLOSERS);
  const years = intBetween(rng, 2, 22);
  const bio = `${first} ${opener} ${joinStyles(styleNames)} tattooing in ${city}, ${closer}`;

  return { name, bio, yearsExperience: years, styleNames };
}
