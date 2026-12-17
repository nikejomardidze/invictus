import { useState, useEffect, type ReactNode } from 'react'
import { SessionContext } from './SessionContext'
import { api } from '../services/api'
import type { Member } from '../features/authentication/types'

export function SessionProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Member | null>(null)
  const [ready, setReady] = useState(false)
  const [offline, setOffline] = useState(false)
  async function refresh() {
    setMe(await api<Member | null>('me'))
    setOffline(false)
  }
  useEffect(() => {
    let current = true
    const clearSession = () => setMe(null)
    window.addEventListener('invictus:signed-out', clearSession)
    api<Member | null>('me')
      .then((data) => {
        if (current) setMe(data)
      })
      .catch(() => {
        if (current) setOffline(true)
      })
      .finally(() => {
        if (current) setReady(true)
      })
    return () => {
      current = false
      window.removeEventListener('invictus:signed-out', clearSession)
    }
  }, [])
  return (
    <SessionContext.Provider value={{ me, ready, refresh }}>
      {offline && (
        <p role="alert">
          Couldn’t check your session.{' '}
          <button onClick={() => window.location.reload()}>Retry</button>
        </p>
      )}
      {children}
    </SessionContext.Provider>
  )
}
