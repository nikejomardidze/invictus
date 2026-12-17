import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  generateToken,
  verifyToken,
  lifetimeSeconds,
  cookieName,
} from '../../api/utils/jwt.ts'
import request from 'supertest'
import app from '../../api/server.ts'

describe('JWT authentication', () => {
  afterEach(() => {
    vi.useRealTimers()
  })
  it('gives each login a distinct token ID', async () => {
    const a = await verifyToken(await generateToken(43))
    const b = await verifyToken(await generateToken(43))
    expect(a?.playerId).toBe(43)
    expect(b?.playerId).toBe(43)
    expect(a?.jti).not.toBe(b?.jti)
  })
  it('expires at the configured lifetime', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    const token = await generateToken(23)
    vi.setSystemTime(Date.now() + lifetimeSeconds * 1000)
    expect(await verifyToken(token)).toBeNull()
  })
  it('rejects altered signatures', async () => {
    const [header, data, signature] = (await generateToken(23)).split('.')
    const changed = (signature.startsWith('a') ? 'b' : 'a') + signature.slice(1)
    expect(await verifyToken([header, data, changed].join('.'))).toBeNull()
  })
  it('rejects invalid cookies on protected routes', async () => {
    await request(app)
      .patch('/api/profile')
      .set('X-Invictus', '1')
      .set('Cookie', cookieName + '=invalid')
      .send({ handle: 'tester', bio: '' })
      .expect(401)
  })
})
