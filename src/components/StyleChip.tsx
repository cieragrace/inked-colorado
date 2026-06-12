import Link from 'next/link';

interface StyleChipProps {
  name: string;
  slug: string;
  active?: boolean;
}

/**
 * A clickable style tag. Renders as a real link to the filtered artist list,
 * so it is keyboard-operable and shareable.
 */
export function StyleChip({ name, slug, active = false }: StyleChipProps): JSX.Element {
  return (
    <Link
      href={`/artists?style=${slug}`}
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-ink-oxblood bg-ink-oxblood text-ink-text'
          : 'border-ink-line text-ink-muted hover:border-ink-accent hover:text-ink-text'
      }`}
    >
      {name}
    </Link>
  );
}
