import { STYLE_DEFS } from '@/lib/styles';

interface FilterBarProps {
  cities: string[];
  selectedStyle?: string;
  selectedCity?: string;
  /** 'home' = larger hero treatment; 'inline' = compact bar above results. */
  layout?: 'home' | 'inline';
}

/**
 * Server-rendered GET form. Submitting navigates to /artists?style=…&city=…,
 * so filters live in the URL (shareable + SEO-friendly, no client JS required).
 */
export function FilterBar({
  cities,
  selectedStyle = '',
  selectedCity = '',
  layout = 'inline',
}: FilterBarProps): JSX.Element {
  const isHome = layout === 'home';
  return (
    <form
      action="/artists"
      method="get"
      role="search"
      aria-label="Filter tattoo artists by style and city"
      className={`grid gap-3 rounded-lg border border-ink-line bg-ink-panel2 p-4 sm:grid-cols-[1fr_1fr_auto] ${
        isHome ? 'sm:p-5' : ''
      }`}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="style" className="text-xs font-medium text-ink-muted">
          Style
        </label>
        <select
          id="style"
          name="style"
          defaultValue={selectedStyle}
          className="rounded-md border border-ink-line bg-ink-bg px-3 py-2 text-sm"
        >
          <option value="">Any style</option>
          {STYLE_DEFS.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="city" className="text-xs font-medium text-ink-muted">
          City
        </label>
        <select
          id="city"
          name="city"
          defaultValue={selectedCity}
          className="rounded-md border border-ink-line bg-ink-bg px-3 py-2 text-sm"
        >
          <option value="">Any city</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className="w-full rounded-md border border-ink-oxblood bg-ink-oxblood px-6 py-2 text-sm font-semibold uppercase tracking-wide text-ink-text transition-colors hover:bg-ink-oxbloodHi sm:w-auto"
        >
          Search
        </button>
      </div>
    </form>
  );
}
