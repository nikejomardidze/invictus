import type { RequestHandler } from 'express'
import { and, eq, isNull } from 'drizzle-orm'
import { db } from '../db/connection.ts'
import { players, revokedTokens } from '../db/schema.ts'
import {
  cookieName,
  cookieOptions,
  verifyToken,
  type Identity,
} from '../utils/jwt.ts'

declare global {
  namespace Express {
    interface Locals {
      identity?: Identity
    }
  }
}

export const readSession: RequestHandler = async (req, res, next) => {
  if (
    req.method !== 'GET' &&
    (req.get('X-Invictus') !== '1' ||
      !req.is('application/json') ||
      req.get('Sec-Fetch-Site') === 'cross-site')
  ) {
    res.status(403).json({ error: 'Use the Invictus app to make changes.' })
    return
  }
  const prefix = cookieName + '='
  const token = req.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix))
    ?.slice(prefix.length)
  if (token) {
    const identity = await verifyToken(token)
    if (identity) {
      // Reject a deleted account or a previously signed-out token.
      const [player] = await db
        .select({ id: players.id })
        .from(players)
        .leftJoin(revokedTokens, eq(revokedTokens.jti, identity.jti))
        .where(
          and(eq(players.id, identity.playerId), isNull(revokedTokens.jti)),
        )
        .limit(1)
      if (player) res.locals.identity = identity
    }
    if (!res.locals.identity) res.clearCookie(cookieName, cookieOptions)
  }
  next()
}

export const requireSession: RequestHandler = (_req, res, next) => {
  if (!res.locals.identity) {
    res.status(401).json({ error: 'Sign in again to continue.' })
    return
  }
  next()
}
