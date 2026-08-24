import { Link } from 'react-router-dom'
import { Clapperboard } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 pb-24 lg:pb-10">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-3">
            <Clapperboard className="text-accent" size={22} />
            <span className="font-display text-lg font-bold">
              CINE<span className="text-gradient">VERSE</span>
            </span>
          </Link>
          <p className="text-sm text-muted max-w-xs">
            Discover movies. Discover TV. Find something worth watching.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3 text-white">Explore</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/movies" className="hover:text-white transition-colors">Movies</Link></li>
            <li><Link to="/tv" className="hover:text-white transition-colors">TV Shows</Link></li>
            <li><Link to="/discover" className="hover:text-white transition-colors">Discover</Link></li>
            <li><Link to="/random" className="hover:text-white transition-colors">Random</Link></li>
            <li><Link to="/watchlist" className="hover:text-white transition-colors">Watchlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3 text-white">Legal</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><span className="cursor-default">Privacy</span></li>
            <li><span className="cursor-default">Terms</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3 text-white">Attribution</h4>
          <p className="text-xs text-muted leading-relaxed">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
            Streaming availability data is powered by JustWatch.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 pt-6 border-t border-white/5 text-xs text-muted">
        © {new Date().getFullYear()} CineVerse. Built for movie and TV lovers.
      </div>
    </footer>
  )
}
