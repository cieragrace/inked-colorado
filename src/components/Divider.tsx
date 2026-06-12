interface DividerProps {
  /** Centered ornament. Defaults to a dagger/cross. */
  ornament?: string;
  /** Optional label rendered between two ornaments, e.g. "Browse by style". */
  label?: string;
  className?: string;
}

/**
 * Gothic section divider: a hairline rule with a centered ornament
 * (dagger/cross "†" by default) or a labeled "† Label †" treatment.
 * Purely decorative — the rule itself is aria-hidden via role="separator".
 */
export function Divider({
  ornament = '†',
  label,
  className = '',
}: DividerProps): JSX.Element {
  return (
    <div className={`rule ${className}`} role="separator" aria-hidden="true">
      {label ? (
        <span className="inline-flex items-center gap-3 whitespace-nowrap">
          <span className="text-3xl leading-none text-ink-blood">{ornament}</span>
          <span className="display text-base tracking-wide text-ink-text">
            {label}
          </span>
          <span className="text-3xl leading-none text-ink-blood">{ornament}</span>
        </span>
      ) : (
        <span className="text-3xl leading-none text-ink-blood">{ornament}</span>
      )}
    </div>
  );
}
