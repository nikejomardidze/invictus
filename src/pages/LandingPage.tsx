import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import EidolonHero from '../features/landing/EidolonHero'
import CommunityGrid from '../features/communities/CommunityGrid'
import { worlds } from '../data/catalog'
export default function LandingPage() {
  return (
    <>
      <EidolonHero />
      <section id="featured" className="page">
        <div className="row">
          <h2>Featured communities</h2>
          <Link to="/communities">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <CommunityGrid items={worlds.slice(0, 3)} />
      </section>
    </>
  )
}
