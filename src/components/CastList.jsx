import { Link } from 'react-router-dom'
import { User } from 'lucide-react'
import { IMG } from '../services/tmdb'

export default function CastList({ cast = [] }) {
  if (!cast.length) return <p className="text-muted text-sm">No cast information available.</p>

  return (
    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2" role="list" aria-label="Cast">
      {cast.slice(0, 20).map((c) => {
        const photo = IMG.profile(c.profile_path, 'w300')
        return (
          <Link
            key={c.credit_id || c.id}
            to={`/person/${c.id}`}
            className="flex-shrink-0 w-24 text-center group"
            role="listitem"
          >
            <div className="h-24 w-24 rounded-full overflow-hidden bg-card ring-1 ring-white/5 mx-auto">
              {photo ? (
                <img src={photo} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-muted">
                  <User size={26} />
                </div>
              )}
            </div>
            <p className="mt-2 text-xs font-medium truncate group-hover:text-accent-cyan transition-colors">{c.name}</p>
            <p className="text-[11px] text-muted truncate">{c.character}</p>
          </Link>
        )
      })}
    </div>
  )
}
