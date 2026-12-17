import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { useSession } from '../../hooks/useSession'
import { api } from '../../services/api'
import { findWorld } from '../../data/catalog'
import HandleField from '../../ui/HandleField'

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { me, refresh } = useSession()
  const [params] = useSearchParams()
  const world = findWorld(params.get('join') || '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const login = mode === 'login'
  const label = login ? 'Sign in' : 'Create account'
  if (me)
    return (
      <Navigate to={world ? '/communities/' + world.id : '/home'} replace />
    )
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api(
        'auth/' + mode,
        'POST',
        Object.fromEntries(new FormData(e.currentTarget)),
      )
      await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit}>
      <h1>{label}</h1>
      {!login && <HandleField />}
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          minLength={10}
          maxLength={128}
          required
          placeholder="At least 10 characters"
          autoComplete={login ? 'current-password' : 'new-password'}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={busy}>
        {label}
        <ArrowRight size={17} />
      </button>
      <Link
        to={
          (login ? '/register' : '/login') + (world ? '?join=' + world.id : '')
        }
      >
        {login ? 'New here? Create an account' : 'Already registered? Sign in'}
      </Link>
    </form>
  )
}
