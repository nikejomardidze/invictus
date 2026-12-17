import { useContext } from 'react'
import { SessionContext } from '../contexts/SessionContext'

export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw Error('useSession requires SessionProvider')
  return session
}
