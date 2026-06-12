import { spawnSync } from 'node:child_process';

/** Reset = re-apply migrations, then re-seed (seed wipes existing rows first). */
function run(cmd: string, args: string[]): void {
  const res = spawnSync(cmd, args, { stdio: 'inherit', shell: false });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

run('tsx', ['src/db/migrate.ts']);
run('tsx', ['src/db/seed.ts']);
