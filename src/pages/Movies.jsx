import { useState } from 'react'
import PageTransition from '../components/PageTransition'
import MediaCard from '../components/MediaCard'
import { SkeletonRow } from '../components/SkeletonCard'
import { EmptyState, ErrorState } from '../components/StateViews'
import { useTMDB } from '../hooks/useTMDB'
import { useGenreLookup } from '../hooks/useGenreLookup'
import { useApp } from '../context/AppContext'
import {
  getPopularMovies,
  getTopRatedMovies,
  getNowPlayingMovies,
  getUpcomingMovies,
} from '../services/tmdb'

const TABS = [
  { key: 'popular', label: 'Popular', fetcher: getPopularMovies },
  { key: 'top_rated', label: 'Top Rated', fetcher: getTopRatedMovies },
  { key: 'now_playing', label: 'Now Playing', fetcher: getNowPlayingMovies },
  { key: 'upcoming', label: 'Upcoming', fetcher: getUpcomingMovies },
]

export default function Movies() {
  const [tab, setTab] = useState('popular')
  const [page, setPage] = useState(1)
  const { region } = useApp()
  const { movieLookup } = useGenreLookup()

  const activeTab = TABS.find((t) => t.key === tab)
  const { data, loading, error, refetch } = useTMDB(
    () => activeTab.fetcher(page, region),
    [tab, page, region]
  )

  function changeTab(key) {
    setTab(key)
    setPage(1)
  }

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Movies</h1>
        <p className="text-muted">Browse the full spectrum of what TMDB has to offer.</p>
      </header>

      <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => changeTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t.key ? 'bg-accent text-white shadow-glow' : 'bg-white/5 text-muted hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : loading ? (
        <SkeletonRow count={12} />
      ) : !data?.results?.length ? (
        <EmptyState title="No movies found." subtitle="Try a different category." />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
            {data.results.map((m) => (
              <MediaCard key={m.id} item={m} mediaType="movie" genreLookup={movieLookup} />
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-5 py-2.5 rounded-full bg-white/5 disabled:opacity-30 hover:bg-white/10 text-sm font-medium transition-colors"
            >
              Previous
            </button>
            <span className="text-sm text-muted">
              Page {page} of {Math.min(data.total_pages || 1, 500)}
            </span>
            <button
              disabled={page >= Math.min(data.total_pages || 1, 500)}
              onClick={() => setPage((p) => p + 1)}
              className="px-5 py-2.5 rounded-full bg-white/5 disabled:opacity-30 hover:bg-white/10 text-sm font-medium transition-colors"
            >
              Next
            </button>
          </div>
        </>
      )}
    </PageTransition>
  )
}
