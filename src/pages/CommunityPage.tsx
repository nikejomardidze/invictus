import { useSession } from '../hooks/useSession'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { findWorld } from '../data/catalog'
import { setMembership } from '../features/communities/membership'
export default function CommunityPage() {
  const { me, refresh } = useSession()
  const { id } = useParams()
  const world = findWorld(id || '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (!world) return <Navigate to="/explore" replace />
  const joined = me?.joined.includes(world.id)
  async function change() {
    setBusy(true)
    setError('')
    try {
      if (id) await setMembership(id, !joined)
      await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="page narrow">
      <Link to="/communities">← Communities</Link>
      <h1>{world.name}</h1>
      <span>
        {world.game} · {world.mode}
      </span>
      <p>{world.about}</p>
      {me ? (
        <button
          className={joined ? 'secondary' : 'primary'}
          disabled={busy}
          onClick={change}
        >
          {joined ? 'Leave community' : 'Join community'}
        </button>
      ) : (
        <Link className="primary" to={'/login?join=' + world.id}>
          Sign in to join <ArrowRight size={17} />
        </Link>
      )}
      {error && <p role="alert">{error}</p>}
      {world.match && (
        <>
          <h2>Ongoing match · Demo</h2>
          <p>
            {world.match} · {world.score}
          </p>
        </>
      )}
    </section>
  )
}
