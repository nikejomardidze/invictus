import { api } from '../../services/api'
export function setMembership(worldId: string, join: boolean) {
  return api('communities/' + encodeURIComponent(worldId), 'PUT', { join })
}
