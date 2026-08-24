import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import MediaCard from './MediaCard'
import { SkeletonRow } from './SkeletonCard'
import { EmptyState, ErrorState } from './StateViews'
import { IMG } from '../services/tmdb'

function PersonCard({ person }) {
  const photo = IMG.profile(person.profile_path, 'w300')
  const knownFor = (person.known_for || [])
    .map((k) => k.title || k.name)
    .filter(Boolean)
    .slice(0, 2)
    .join(', ')
  return (
    <Link to={`/person/${person.id}`} className="flex-shrink-0 w-[140px] text-center group">
      <div className="h-[140px] w-[140px] rounded-full overflow-hidden bg-card ring-1 ring-white/5 mx-auto">
        {photo ? (
          <img src={photo} alt={person.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-muted">
            <User size={32} />
          </div>
        )}
      </div>
      <p className="mt-2.5 text-sm font-medium truncate group-hover:text-accent-cyan transition-colors">{person.name}</p>
      {knownFor && <p className="text-xs text-muted truncate">{knownFor}</p>}
    </Link>
  )
}

export default function SearchResults({ query, loading, error, results, onRetry }) {
  if (!query) {
    return (
      <EmptyState
        title="Start typing to search."
        subtitle="Find movies, TV shows, and the people behind them across the entire TMDB catalog."
      />
    )
  }

  if (error) return <ErrorState error={error} onRetry={onRetry} />

  if (loading) {
    return (
      <div className="space-y-10">
        <SkeletonRow />
        <SkeletonRow />
      </div>
    )
  }

  const movies = results?.filter((r) => r.media_type === 'movie') || []
  const tv = results?.filter((r) => r.media_type === 'tv') || []
  const people = results?.filter((r) => r.media_type === 'person') || []

  if (!movies.length && !tv.length && !people.length) {
    return (
      <EmptyState
        title={`No results for "${query}"`}
        subtitle="Try a different title, actor, or director."
      />
    )
  }

  return (
    <div className="space-y-10">
      {movies.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">Movies</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {movies.map((m) => (
              <MediaCard key={m.id} item={m} mediaType="movie" />
            ))}
          </div>
        </section>
      )}
      {tv.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">TV Shows</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {tv.map((t) => (
              <MediaCard key={t.id} item={t} mediaType="tv" />
            ))}
          </div>
        </section>
      )}
      {people.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">People</h2>
          <motion.div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">
            {people.map((p) => (
              <PersonCard key={p.id} person={p} />
            ))}
          </motion.div>
        </section>
      )}
    </div>
  )
}
