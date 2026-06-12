import { createClient, type Client } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { resolveDbCredentials } from './credentials';
import * as schema from './schema';

/**
 * A single shared Drizzle client. In dev, Next.js hot-reload can create many
 * module instances, so we cache the client on `globalThis`.
 */
const globalForDb = globalThis as unknown as {
  __libsqlClient?: Client;
  __db?: LibSQLDatabase<typeof schema>;
};

function buildClient(): Client {
  const creds = resolveDbCredentials();
  return createClient({ url: creds.url, authToken: creds.authToken });
}

export const libsql: Client = globalForDb.__libsqlClient ?? buildClient();
export const db: LibSQLDatabase<typeof schema> =
  globalForDb.__db ?? drizzle(libsql, { schema });

if (process.env.NODE_ENV !== 'production') {
  globalForDb.__libsqlClient = libsql;
  globalForDb.__db = db;
}

export { schema };
