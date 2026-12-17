import { Link } from 'react-router-dom'
import { useSession } from '../../hooks/useSession'
import {
  ArrowUpRight,
  Check,
  Crown,
  Sparkles,
  Shield,
  Trees,
  Flame,
  Orbit,
  type LucideIcon,
} from 'lucide-react'
import type { World } from '../../data/catalog'
const icons: Record<string, LucideIcon> = {
  eidolon: Crown,
  vesper: Sparkles,
  ironclad: Shield,
  grove: Trees,
  ember: Flame,
  orbit: Orbit,
}
export default function CommunityGrid({ items }: { items: World[] }) {
  const { me } = useSession()
  return (
    <div className="cards">
      {items.map((w) => {
        const Icon = icons[w.id] ?? Orbit
        return (
          <Link
            key={w.id}
            className={'card ' + w.id}
            to={'/communities/' + w.id}
          >
            <div className="row">
              <Icon size={32} strokeWidth={1.4} />
              {me?.joined.includes(w.id) ? (
                <span className="member">
                  <Check size={14} /> Joined
                </span>
              ) : (
                <ArrowUpRight size={18} />
              )}
            </div>
            <h3>{w.name}</h3>
            <p>
              {w.game} · {w.mode}
            </p>
          </Link>
        )
      })}
    </div>
  )
}
