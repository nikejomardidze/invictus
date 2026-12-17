import { Router } from 'express'
import { setMembership } from '../controllers/communityController.ts'
import { requireSession } from '../middleware/auth.ts'
import { validateBody, membershipSchema } from '../middleware/validation.ts'
const router = Router()
router.put(
  '/:world',
  requireSession,
  validateBody(membershipSchema),
  setMembership,
)
export default router
