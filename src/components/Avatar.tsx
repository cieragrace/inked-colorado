interface AvatarProps {
  name: string;
}

/** Deterministic initials avatar — no external images. */
export function Avatar({ name }: AvatarProps): JSX.Element {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
  return (
    <span
      aria-hidden="true"
      className="display grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink-oxblood bg-ink-panel2 text-lg text-ink-blood"
    >
      {initials}
    </span>
  );
}
