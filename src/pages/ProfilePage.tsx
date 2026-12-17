import { Navigate } from 'react-router-dom'
import ProfileForm from '../features/profile/ProfileForm'
import { useSession } from '../hooks/useSession'

export default function ProfilePage() {
  const { me } = useSession()
  return me ? (
    <section className="account">
      <ProfileForm member={me} />
    </section>
  ) : (
    <Navigate to="/login" replace />
  )
}
