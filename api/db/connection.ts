import { fileURLToPath } from 'node:url'
import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { databaseUrl } from './url.ts'
import * as schema from './schema.ts'

export const pool = new Pool({ connectionString: databaseUrl })
pool.on('error', (error) =>
  console.error('Idle database connection lost:', error.message),
)
export const db = drizzle(pool, { schema })

export async function initializeDatabase() {
  const migrationsFolder = fileURLToPath(
    new URL('../../migrations', import.meta.url),
  )
  await migrate(db, { migrationsFolder })
}
