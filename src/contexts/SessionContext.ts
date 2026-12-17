import { createContext } from 'react'
import type { Member } from '../features/authentication/types'

type Session = {
  me: Member | null
  ready: boolean
  refresh: () => Promise<void>
}

export const SessionContext = createContext<Session | null>(null)
