import { migrate } from 'drizzle-orm/libsql/migrator';
import { db, libsql } from './client';
import { resolveDbCredentials } from './credentials';

async function main(): Promise<void> {
  const { url } = resolveDbCredentials();
  console.log(`[migrate] applying migrations to ${url}`);
  await migrate(db, { migrationsFolder: './drizzle' });
  console.log('[migrate] done');
  libsql.close();
}

main().catch((err: unknown) => {
  console.error('[migrate] failed:', err);
  process.exit(1);
});
