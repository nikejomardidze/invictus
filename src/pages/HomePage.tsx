import { ArrowRight } from 'lucide-react'
import { useSession } from '../hooks/useSession'
import { Link, Navigate } from 'react-router-dom'
import { worlds } from '../data/catalog'
import CommunityGrid from '../features/communities/CommunityGrid'
import ActivityFeed from '../features/home/ActivityFeed'
import Matches from '../features/home/Matches'
export default function HomePage() {
  const { me } = useSession()
  if (!me) return <Navigate to="/login" replace />
  const joined = worlds.filter((w) => me.joined.includes(w.id))

  return (
    <section className="page">
      <h1>Welcome, {me.handle}</h1>
      <div className="row">
        <h2>Your communities</h2>
        <Link to="/explore">
          Explore <ArrowRight size={17} />
        </Link>
      </div>
      {joined.length ? (
        <CommunityGrid items={joined} />
      ) : (
        <p>Join a community to see its matches here.</p>
      )}
      <div className="columns">
        <Matches joined={joined} />
        <ActivityFeed activity={me.activity} />
      </div>
    </section>
  )
}
