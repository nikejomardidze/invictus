import type { RequestHandler } from 'express'
import { z } from 'zod'
export function validateBody(schema: z.ZodType): RequestHandler {
  return (req, _res, next) => {
    req.body = schema.parse(req.body)
    next()
  }
}
export const credentials = z.object({
  email: z.string().trim().email().max(254).toLowerCase(),
  password: z.string().min(10).max(128),
})
export const handle = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9_]{3,24}$/)

export const registerSchema = credentials.extend({ handle })
export const profileSchema = z.object({
  handle,
  bio: z.string().trim().max(180),
})
export const membershipSchema = z.object({ join: z.boolean() })
