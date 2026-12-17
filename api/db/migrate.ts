import { initializeDatabase, pool } from './connection.ts'
try {
  await initializeDatabase()
  console.log('Invictus schema is up to date.')
} finally {
  await pool.end()
}
