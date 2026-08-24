import { useState } from 'react'
import PageTransition from '../components/PageTransition'
import MediaCard from '../components/MediaCard'
import { SkeletonRow } from '../components/SkeletonCard'
import { EmptyState, ErrorState } from '../components/StateViews'
import { useTMDB } from '../hooks/useTMDB'
import { useGenreLookup } from '../hooks/useGenreLookup'
import { getTrending } from '../services/tmdb'

export default function Trending() {
  const [window_, setWindow] = useState('day')
  const { movieLookup, tvLookup } = useGenreLookup()
  const { data, loading, error, refetch } = useTMDB(() => getTrending('all', window_), [window_])

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Trending</h1>
          <p className="text-muted">What everyone's watching right now.</p>
        </div>
        <div className="flex gap-2">
          {[
            { key: 'day', label: 'Today' },
            { key: 'week', label: 'This Week' },
          ].map((w) => (
            <button
              key={w.key}
              onClick={() => setWindow(w.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                window_ === w.key ? 'bg-accent text-white shadow-glow' : 'bg-white/5 text-muted hover:text-white'
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
      </header>

      {error ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : loading ? (
        <SkeletonRow count={12} />
      ) : !data?.results?.length ? (
        <EmptyState title="Nothing trending right now." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
          {data.results
            .filter((r) => r.media_type !== 'person')
            .map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                mediaType={item.media_type}
                genreLookup={item.media_type === 'tv' ? tvLookup : movieLookup}
              />
            ))}
        </div>
      )}
    </PageTransition>
  )
}
