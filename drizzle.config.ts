import type { Config } from 'drizzle-kit';
import { resolveDbCredentials } from './src/db/credentials';

const creds = resolveDbCredentials();

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'turso',
  dbCredentials: {
    url: creds.url,
    authToken: creds.authToken,
  },
} satisfies Config;
