import { randomBytes } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

// Local development only. Keep this file outside public/ and out of Git.
function loadKey(): Uint8Array {
  let secret = process.env.JWT_SECRET
  if (!secret) {
    if (process.env.NODE_ENV === 'production')
      throw Error(
        'Set JWT_SECRET to 32 random bytes encoded as 64 hex characters.',
      )
    if (process.env.NODE_ENV === 'test') return randomBytes(32)
    const path = new URL('../.env.jwt.local', import.meta.url)
    try {
      writeFileSync(
        path,
        'JWT_SECRET=' + randomBytes(32).toString('hex') + '\n',
        { flag: 'wx', mode: 0o600 },
      )
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error
    }
    secret = parseEnv(readFileSync(path, 'utf8')).JWT_SECRET
  }
  if (!secret || !/^[a-f0-9]{64}$/i.test(secret))
    throw Error('JWT_SECRET must contain 64 hexadecimal characters.')
  return Buffer.from(secret, 'hex')
}
export const signingKey = loadKey()
