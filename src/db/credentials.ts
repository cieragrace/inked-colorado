/**
 * Resolve database credentials with a clear precedence:
 *   1. TURSO_DATABASE_URL + TURSO_AUTH_TOKEN (production / Turso) — existing env wins.
 *   2. DATABASE_URL (any libSQL URL, including a local `file:` url).
 *   3. Fallback to a local SQLite file at `file:./local.db`.
 *
 * This keeps dev frictionless (no env required) while letting prod env vars
 * take over without code changes.
 */
export interface DbCredentials {
  url: string;
  authToken: string | undefined;
}

export function resolveDbCredentials(): DbCredentials {
  const tursoUrl = process.env.TURSO_DATABASE_URL?.trim();
  const tursoToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (tursoUrl) {
    return { url: tursoUrl, authToken: tursoToken || undefined };
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  return {
    url: databaseUrl || 'file:./local.db',
    authToken: undefined,
  };
}
