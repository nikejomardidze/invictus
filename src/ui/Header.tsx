import { useSession } from '../hooks/useSession'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
export default function Header() {
  const { me } = useSession()
  const [open, setOpen] = useState(false)
  const links = [...(me ? ['Home'] : []), 'Explore', 'Communities', 'Games']
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="mark" aria-hidden="true" />
        INVICTUS
      </Link>
      <nav className={open ? 'open' : ''} id="navigation">
        {links.map((label) => (
          <NavLink
            key={label}
            to={'/' + label.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="primary sign" to={me ? '/profile' : '/login'}>
        {me ? '@' + me.handle : 'Sign in'}
        <ArrowUpRight size={16} />
      </Link>
      <button
        className="hamburger"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
