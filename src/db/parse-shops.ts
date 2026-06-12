import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export interface ParsedShop {
  name: string;
  city: string;
  area: string | null;
  website: string | null;
  instagram: string | null;
}

function clean(value: string | undefined): string | null {
  if (value == null) return null;
  const v = value.trim();
  if (v === '' || v === '—' || v === '-') return null;
  return v;
}

/** Parse data/shops.txt — pipe-delimited, skipping blank lines and `#` comments. */
export function parseShops(
  filePath = resolve(process.cwd(), 'data/shops.txt')
): ParsedShop[] {
  const raw = readFileSync(filePath, 'utf8');
  const out: ParsedShop[] = [];

  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed === '' || trimmed.startsWith('#')) continue;

    const parts = trimmed.split('|').map((p) => p.trim());
    const name = clean(parts[0]);
    const city = clean(parts[1]);
    if (!name || !city) continue; // name + city are required

    out.push({
      name,
      city,
      area: clean(parts[2]),
      website: clean(parts[3]),
      instagram: clean(parts[4]),
    });
  }

  return out;
}
