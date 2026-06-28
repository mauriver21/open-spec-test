import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Client } from 'pg';
import path from 'path';

const runMigrations = async () => {
  const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/postgres';
  const client = new Client({ connectionString });

  console.log('[migrations]: Connecting to database...');
  await client.connect();

  const db = drizzle(client);

  console.log('[migrations]: Running pending migrations...');
  await migrate(db, {
    migrationsFolder: path.resolve(__dirname, '../drizzle'),
  });

  console.log('[migrations]: Migrations completed successfully!');
  await client.end();
};

runMigrations().catch((error) => {
  console.error('[migrations]: Migration failed:', error);
  process.exit(1);
});
