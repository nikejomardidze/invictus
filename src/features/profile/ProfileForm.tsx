import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSession } from '../../hooks/useSession'
import { api } from '../../services/api'
import HandleField from '../../ui/HandleField'
import type { Member } from '../authentication/types'

export default function ProfileForm({ member }: { member: Member }) {
  const { refresh } = useSession()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')
    setStatus('')
    try {
      await api(
        'profile',
        'PATCH',
        Object.fromEntries(new FormData(e.currentTarget)),
      )
      await refresh()
      setStatus('Profile saved.')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  async function logout() {
    setBusy(true)
    try {
      await api('logout', 'POST', {})
      navigate('/', { replace: true })
      await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit}>
      <h1>Your profile</h1>
      <HandleField initial={member.handle} />
      <label>
        Bio
        <textarea
          name="bio"
          maxLength={180}
          rows={4}
          defaultValue={member.bio}
          placeholder="What do you play?"
        />
      </label>
      {error && <p role="alert">{error}</p>}
      {status && <span role="status">{status}</span>}
      <button className="primary" disabled={busy}>
        Save profile
        <ArrowRight size={17} />
      </button>
      <button type="button" disabled={busy} onClick={logout}>
        Sign out
      </button>
    </form>
  )
}
