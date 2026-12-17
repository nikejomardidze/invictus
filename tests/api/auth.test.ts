import { describe, expect, it } from 'vitest'
import request from 'supertest'
import app from '../../api/server.ts'

describe('Invictus API', () => {
  it('returns a signed-out session for a new visitor', async () => {
    const { body } = await request(app).get('/api/me').expect(200)
    expect(body).toBeNull()
  })
  it('validates registration before touching PostgreSQL', async () => {
    await request(app)
      .post('/api/auth/register')
      .set('X-Invictus', '1')
      .send({ handle: 'abc', email: 'me@example.com', password: 'short' })
      .expect(400)
  })
  it('requires sign-in to edit a profile or join', async () => {
    await request(app)
      .patch('/api/profile')
      .set('X-Invictus', '1')
      .send({ handle: 'user', bio: '' })
      .expect(401)
    await request(app)
      .put('/api/communities/eidolon')
      .set('X-Invictus', '1')
      .send({ join: true })
      .expect(401)
  })
  it('returns JSON for unknown endpoints', async () => {
    await request(app)
      .get('/api/unknown')
      .expect('Content-Type', /json/)
      .expect(404)
  })
})
