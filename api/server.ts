import express from 'express'
import { readSession } from './middleware/auth.ts'
import { errorHandler } from './middleware/errorHandler.ts'
import authRoutes from './routes/authRoutes.ts'
import profileRoutes from './routes/profileRoutes.ts'
import communityRoutes from './routes/communityRoutes.ts'

// Export the application independently so Supertest can exercise it without a running dev server.
export const app = express()
app.disable('x-powered-by')
app.use(
  '/api',
  express.json({ limit: '8kb' }),
  (_req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  },
  readSession,
)
app.use('/api', authRoutes)
app.use('/api', profileRoutes)
app.use('/api/communities', communityRoutes)
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Unknown endpoint.' })
})
app.use(errorHandler)
export default app
