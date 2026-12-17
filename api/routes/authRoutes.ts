import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { register, login, logout } from '../controllers/authController.ts'
import {
  credentials,
  registerSchema,
  validateBody,
} from '../middleware/validation.ts'
const router = Router()
router.use(
  '/auth',
  rateLimit({
    windowMs: 900000,
    limit: 25,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts. Try again in 15 minutes.' },
  }),
)

router.post('/auth/register', validateBody(registerSchema), register)
router.post('/auth/login', validateBody(credentials), login)
router.post('/logout', logout)
export default router
