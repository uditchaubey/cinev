import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Menu, X, Globe, Clapperboard, Shuffle } from 'lucide-react'
import { REGIONS } from '../services/tmdb'
import { useApp } from '../context/AppContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies' },
  { to: '/tv', label: 'TV Shows' },
  { to: '/discover', label: 'Discover' },
  { to: '/trending', label: 'Trending' },
  { to: '/random', label: 'Random' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [regionOpen, setRegionOpen] = useState(false)
  const [query, setQuery] = useState('')
  const { region, setRegion } = useApp()
  const navigate = useNavigate()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function submitSearch(e) {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    setMobileOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="CineVerse home">
          <Clapperboard className="text-accent" size={24} />
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
            CINE<span className="text-gradient">VERSE</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-muted hover:text-white hover:bg-white/5'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 flex-1 max-w-sm">
          <form onSubmit={submitSearch} className="relative w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Search movies, TV shows, actors..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-3 py-2 text-sm placeholder:text-muted focus:bg-white/10 focus:border-accent/50 outline-none transition-colors"
              aria-label="Search movies, TV shows, and actors"
            />
          </form>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="relative hidden sm:block">
            <button
              onClick={() => setRegionOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={regionOpen}
              className="flex items-center gap-1.5 text-sm px-3 py-2 rounded-full hover:bg-white/5 transition-colors"
            >
              <Globe size={16} />
              <span>{region}</span>
            </button>
            <AnimatePresence>
              {regionOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="listbox"
                  className="absolute right-0 mt-2 w-44 glass-panel rounded-xl overflow-hidden py-1 shadow-xl"
                >
                  {REGIONS.map((r) => (
                    <li key={r.code}>
                      <button
                        role="option"
                        aria-selected={region === r.code}
                        onClick={() => {
                          setRegion(r.code)
                          setRegionOpen(false)
                        }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-white/10 transition-colors ${
                          region === r.code ? 'text-accent-cyan' : ''
                        }`}
                      >
                        {r.label}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/random"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-accent/90 hover:bg-accent px-3.5 py-2 text-sm font-semibold transition-colors shadow-glow"
          >
            <Shuffle size={14} /> Surprise Me
          </Link>

          <button
            className="lg:hidden h-9 w-9 flex items-center justify-center rounded-full hover:bg-white/5"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden glass-panel overflow-hidden"
          >
            <div className="p-4 space-y-3">
              <form onSubmit={submitSearch} className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  type="search"
                  placeholder="Search movies, TV shows, actors..."
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-3 py-2.5 text-sm outline-none"
                />
              </form>
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive ? 'bg-white/10 text-white' : 'text-muted'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/watchlist"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-muted"
                >
                  Watchlist
                </NavLink>
              </nav>
              <div className="flex flex-wrap gap-2 pt-1">
                {REGIONS.map((r) => (
                  <button
                    key={r.code}
                    onClick={() => setRegion(r.code)}
                    className={`text-xs px-3 py-1.5 rounded-full border ${
                      region === r.code ? 'border-accent text-accent-cyan' : 'border-white/10 text-muted'
                    }`}
                  >
                    {r.code}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
