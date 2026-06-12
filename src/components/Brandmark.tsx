interface BrandmarkProps {
  variant?: 'strip' | 'footer';
}

/**
 * Reusable "Ciera Grace Consulting" brandmark with a small CG monogram,
 * linking out to the consulting site. Used as a top strip and in the footer.
 */
export function Brandmark({ variant = 'strip' }: BrandmarkProps): JSX.Element {
  const isStrip = variant === 'strip';
  return (
    <a
      href="https://cieragraceconsulting.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 ${
        isStrip ? 'text-xs' : 'text-sm'
      } text-ink-muted hover:text-ink-text transition-colors`}
    >
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-sm border border-ink-oxblood bg-ink-oxblood text-[0.65rem] font-bold tracking-tight text-ink-text"
      >
        CG
      </span>
      <span>
        Built by{' '}
        <span className="font-medium text-ink-text">Ciera Grace Consulting</span>
      </span>
    </a>
  );
}
