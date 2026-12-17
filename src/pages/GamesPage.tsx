import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { games } from '../data/catalog'
export default function GamesPage() {
  return (
    <section className="page">
      <h1>Games</h1>
      {games.map((g) => (
        <Link
          className="line"
          key={g}
          to={'/explore?game=' + encodeURIComponent(g)}
        >
          {g}
          <ArrowRight size={18} />
        </Link>
      ))}
    </section>
  )
}
