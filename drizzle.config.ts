import { defineConfig } from 'drizzle-kit'
import { databaseUrl } from './api/db/url.ts'

export default defineConfig({
  dialect: 'postgresql',
  schema: './api/db/schema.ts',
  out: './migrations',
  dbCredentials: { url: databaseUrl },
})
