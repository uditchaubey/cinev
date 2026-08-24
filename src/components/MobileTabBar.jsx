import { NavLink } from 'react-router-dom'
import { Home, Compass, Shuffle, Bookmark, Search } from 'lucide-react'

const tabs = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/discover', label: 'Discover', icon: Compass },
  { to: '/random', label: 'Random', icon: Shuffle },
  { to: '/watchlist', label: 'Watchlist', icon: Bookmark },
  { to: '/search', label: 'Search', icon: Search },
]

export default function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="flex items-center justify-between px-2">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2.5 text-[10px] font-medium ${
                  isActive ? 'text-accent-cyan' : 'text-muted'
                }`
              }
            >
              <Icon size={19} />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
