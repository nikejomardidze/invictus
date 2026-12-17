import { randomUUID } from 'node:crypto'
import { SignJWT, jwtVerify, errors } from 'jose'
import { signingKey } from './signingKey.ts'

const issuer = 'invictus'
const audience = 'invictus-web'
const algorithm = 'HS256'
export const lifetimeSeconds = 12 * 60 * 60
export const cookieName = 'inv_access'
export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/api',
  secure: process.env.NODE_ENV === 'production',
}

export type Identity = { playerId: number; jti: string; expiresAt: Date }

export function generateToken(playerId: number) {
  const issuedAt = Math.floor(Date.now() / 1000)
  return new SignJWT({})
    .setProtectedHeader({ alg: algorithm, typ: 'JWT' })
    .setSubject(String(playerId))
    .setIssuer(issuer)
    .setAudience(audience)
    .setJti(randomUUID())
    .setIssuedAt(issuedAt)
    .setExpirationTime(issuedAt + lifetimeSeconds)
    .sign(signingKey)
}

export async function verifyToken(token: string): Promise<Identity | null> {
  try {
    const { payload } = await jwtVerify(token, signingKey, {
      algorithms: [algorithm],
      issuer,
      audience,
      typ: 'JWT',
      requiredClaims: ['sub', 'jti', 'iat', 'exp'],
      maxTokenAge: lifetimeSeconds,
    })
    const playerId = Number(payload.sub)
    if (
      !Number.isSafeInteger(playerId) ||
      playerId < 1 ||
      playerId > 2147483647 ||
      !payload.exp ||
      !payload.jti ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        payload.jti,
      )
    )
      return null
    return {
      playerId,
      jti: payload.jti,
      expiresAt: new Date(payload.exp * 1000),
    }
  } catch (error) {
    if (error instanceof errors.JOSEError) return null
    throw error
  }
}
