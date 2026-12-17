import { useSession } from '../../hooks/useSession'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { worlds, games } from '../../data/catalog'
import CommunityGrid from './CommunityGrid'
import { filterWorlds } from './filterWorlds'
export default function CommunityDirectory({
  community = false,
}: {
  community?: boolean
}) {
  const { me } = useSession()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const game = params.get('game') || ''
  const mine = community && !!me && params.get('mine') === 'yes'
  function filter(key: string, val: string) {
    const next = new URLSearchParams(params)
    if (val) next.set(key, val)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const items = filterWorlds(worlds, q, game, mine ? me?.joined : undefined)
  return (
    <section className="page">
      <h1>{community ? 'Communities' : 'Explore worlds'}</h1>
      <div className="filters">
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Search"
            placeholder="Search by name, game or mode"
            value={q}
            onChange={(e) => filter('q', e.target.value)}
          />
        </label>
        <select
          aria-label="Game"
          value={game}
          onChange={(e) => filter('game', e.target.value)}
        >
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        {community && me && (
          <button
            className="secondary"
            aria-pressed={mine}
            onClick={() => filter('mine', mine ? '' : 'yes')}
          >
            {mine ? 'Show all' : 'My communities'}
          </button>
        )}
      </div>
      {items.length ? (
        <CommunityGrid items={items} />
      ) : (
        <p>
          No communities found.{' '}
          <button onClick={() => setParams({})}>Clear filters</button>
        </p>
      )}
    </section>
  )
}
