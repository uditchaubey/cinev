import { Link } from 'react-router-dom'
import { User, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { IMG } from '../services/tmdb'
import { SkeletonRow } from './SkeletonCard'
import { ErrorState } from './StateViews'

export default function PopularActorsRow({ people, loading, error, onRetry }) {
  const scrollerRef = useRef(null)
  function scrollBy(dir) {
    scrollerRef.current?.scrollBy({ left: dir * 600, behavior: 'smooth' })
  }

  if (error) {
    return (
      <section className="py-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold px-4 sm:px-6 lg:px-10 mb-4">
          Popular Actors
        </h2>
        <ErrorState error={error} onRetry={onRetry} />
      </section>
    )
  }

  return (
    <section className="py-6">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 mb-4">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">Popular Actors</h2>
        <div className="flex gap-2">
          <button onClick={() => scrollBy(-1)} aria-label="Scroll left" className="h-8 w-8 rounded-full glass flex items-center justify-center hover:bg-white/10">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => scrollBy(1)} aria-label="Scroll right" className="h-8 w-8 rounded-full glass flex items-center justify-center hover:bg-white/10">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      {loading ? (
        <SkeletonRow />
      ) : (
        <div ref={scrollerRef} className="flex gap-5 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-10 pb-2">
          {people?.map((p) => {
            const photo = IMG.profile(p.profile_path, 'w300')
            return (
              <Link key={p.id} to={`/person/${p.id}`} className="flex-shrink-0 w-[120px] text-center group">
                <div className="h-[120px] w-[120px] rounded-full overflow-hidden bg-card ring-1 ring-white/5 mx-auto">
                  {photo ? (
                    <img src={photo} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted">
                      <User size={28} />
                    </div>
                  )}
                </div>
                <p className="mt-2.5 text-sm font-medium truncate group-hover:text-accent-cyan transition-colors">{p.name}</p>
                <p className="text-[11px] text-muted truncate">{p.known_for_department}</p>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}
