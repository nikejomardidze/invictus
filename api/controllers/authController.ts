import type { RequestHandler, Response } from 'express'
import { eq, lte } from 'drizzle-orm'
import { db } from '../db/connection.ts'
import { players, revokedTokens } from '../db/schema.ts'
import {
  cookieName,
  cookieOptions,
  generateToken,
  lifetimeSeconds,
  type Identity,
} from '../utils/jwt.ts'
import { hashPassword, comparePassword } from '../utils/passwords.ts'

async function revoke(identity: Identity) {
  const { jti, expiresAt } = identity
  await db
    .insert(revokedTokens)
    .values({ jti, expiresAt })
    .onConflictDoNothing()
}
async function signIn(res: Response, playerId: number) {
  const token = await generateToken(playerId)
  if (res.locals.identity) await revoke(res.locals.identity)
  await db.delete(revokedTokens).where(lte(revokedTokens.expiresAt, new Date()))
  res
    .cookie(cookieName, token, {
      ...cookieOptions,
      maxAge: lifetimeSeconds * 1000,
    })
    .json({ ok: true })
}
export const register: RequestHandler = async (req, res) => {
  const { email, password, handle } = req.body
  const passwordHash = await hashPassword(password)
  const [user] = await db
    .insert(players)
    .values({ email, handle, passwordHash })
    .returning({ id: players.id })
  await signIn(res, user.id)
}
export const login: RequestHandler = async (req, res) => {
  const { email, password } = req.body
  const [user] = await db
    .select({ id: players.id, passwordHash: players.passwordHash })
    .from(players)
    .where(eq(players.email, email))
    .limit(1)
  if (!(await comparePassword(password, user?.passwordHash)) || !user) {
    res.status(401).json({ error: 'Check your email and password.' })
    return
  }
  await signIn(res, user.id)
}
export const logout: RequestHandler = async (_req, res) => {
  if (res.locals.identity) await revoke(res.locals.identity)
  res.clearCookie(cookieName, cookieOptions).json({ ok: true })
}
