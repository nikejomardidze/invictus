import { createServer } from 'node:http'
import { resolve } from 'node:path'
import express from 'express'
import { app } from './server.ts'
import { initializeDatabase } from './db/connection.ts'

const httpServer = createServer(app)
const port = Number(process.env.PORT || 5173)
const built = process.argv.includes('--built')
try {
  await initializeDatabase()
} catch (error) {
  console.error(
    'Cannot initialize PostgreSQL. Start Docker Desktop and run npm run db:up, or check DATABASE_URL.',
  )
  throw error
}

if (built) {
  app.use(express.static(resolve('dist')))
  app.get('/{*path}', (_req, res) => res.sendFile(resolve('dist/index.html')))
} else {
  // Vite handles React and hot updates on the same port as Express.
  const { createServer: createVite } = await import('vite')
  const vite = await createVite({
    configLoader: 'native',
    server: { middlewareMode: true, ws: { server: httpServer } },
    appType: 'spa',
  })
  app.use(vite.middlewares)
}
httpServer.listen(port, '127.0.0.1', () =>
  console.log('Invictus ready at http://127.0.0.1:' + port),
)
