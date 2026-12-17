import { Router } from 'express'
import { currentUser, editProfile } from '../controllers/profileController.ts'
import { requireSession } from '../middleware/auth.ts'
import { validateBody, profileSchema } from '../middleware/validation.ts'
const router = Router()
router.get('/me', currentUser)
router.patch(
  '/profile',
  requireSession,
  validateBody(profileSchema),
  editProfile,
)
export default router
