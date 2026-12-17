import { Link } from 'react-router-dom'
import type { World } from '../../data/catalog'
export default function Matches({ joined }: { joined: World[] }) {
  const matches = joined.filter((world) => world.match)
  return (
    <div>
      <h2>Ongoing matches</h2>
      {matches.length ? (
        matches.map((w) => (
          <Link className="line" key={w.id} to={'/communities/' + w.id}>
            {w.match} · Demo <small>{w.score}</small>
          </Link>
        ))
      ) : (
        <p>No matches in your communities right now.</p>
      )}
    </div>
  )
}
