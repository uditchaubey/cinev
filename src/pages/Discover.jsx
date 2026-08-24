import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SlidersHorizontal, Search as SearchIcon } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import GenreSelector from '../components/GenreSelector'
import MediaCard from '../components/MediaCard'
import { SkeletonRow } from '../components/SkeletonCard'
import { EmptyState, ErrorState } from '../components/StateViews'
import { useTMDB } from '../hooks/useTMDB'
import { useGenreLookup } from '../hooks/useGenreLookup'
import { useApp } from '../context/AppContext'
import { discover, LANGUAGES } from '../services/tmdb'

const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'Popular' },
  { value: 'vote_average.desc', label: 'Top Rated' },
  { value: 'primary_release_date.desc', label: 'Newest' },
  { value: 'vote_count.desc', label: 'Most Voted' },
]

const currentYear = new Date().getFullYear()

export default function Discover() {
  const [params, setParams] = useSearchParams()
  const { region } = useApp()
  const { movieGenres, tvGenres, movieLookup, tvLookup } = useGenreLookup()

  const [mediaType, setMediaType] = useState('movie')
  const [selectedGenres, setSelectedGenres] = useState(
    params.get('genres') ? params.get('genres').split(',').map(Number) : []
  )
  const [language, setLanguage] = useState('')
  const [year, setYear] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [minRuntime, setMinRuntime] = useState(0)
  const [sortBy, setSortBy] = useState('popularity.desc')
  const [page, setPage] = useState(1)
  const [appliedFilters, setAppliedFilters] = useState(null)

  const genreList = mediaType === 'movie' ? movieGenres : tvGenres
  const genreLookup = mediaType === 'movie' ? movieLookup : tvLookup

  function toggleGenre(id) {
    setSelectedGenres((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]))
  }

  function buildQuery() {
    const q = {
      with_genres: selectedGenres.join(','),
      sort_by: sortBy,
      'vote_average.gte': minRating || undefined,
      with_original_language: language || undefined,
      region,
    }
    if (mediaType === 'movie') {
      q['primary_release_year'] = year || undefined
      q['with_runtime.gte'] = minRuntime || undefined
    } else {
      q['first_air_date_year'] = year || undefined
    }
    return q
  }

  function applyFilters() {
    setPage(1)
    setAppliedFilters({ mediaType, query: buildQuery() })
  }

  // Auto-apply once on mount if genres came from URL (e.g. "Browse by Genre" click)
  useEffect(() => {
    if (params.get('genres')) {
      setAppliedFilters({ mediaType: 'movie', query: buildQuery() })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { data, loading, error, refetch } = useTMDB(
    () => discover(appliedFilters.mediaType, { ...appliedFilters.query, page }),
    [appliedFilters, page],
    { skip: !appliedFilters }
  )

  function resetFilters() {
    setSelectedGenres([])
    setLanguage('')
    setYear('')
    setMinRating(0)
    setMinRuntime(0)
    setSortBy('popularity.desc')
    setParams({})
    setAppliedFilters(null)
  }

  const years = useMemo(() => Array.from({ length: 60 }, (_, i) => currentYear - i), [])

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">Discover</h1>
        <p className="text-muted">Build your own query — genres, language, rating, and more.</p>
      </header>

      <div className="flex gap-2 mb-6">
        {['movie', 'tv'].map((t) => (
          <button
            key={t}
            onClick={() => {
              setMediaType(t)
              setAppliedFilters(null)
            }}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              mediaType === t ? 'bg-accent text-white shadow-glow' : 'bg-white/5 text-muted hover:text-white'
            }`}
          >
            {t === 'movie' ? 'Movies' : 'TV Shows'}
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-2xl p-5 sm:p-7 space-y-6 mb-10">
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <SlidersHorizontal size={15} /> Genres
          </h3>
          <GenreSelector genres={genreList} selected={selectedGenres} onToggle={toggleGenre} />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-accent/50"
            >
              <option value="" className="bg-bg-secondary">Any language</option>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-bg-secondary">
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              {mediaType === 'movie' ? 'Release Year' : 'First Air Year'}
            </label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-accent/50"
            >
              <option value="" className="bg-bg-secondary">Any year</option>
              {years.map((y) => (
                <option key={y} value={y} className="bg-bg-secondary">
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">
              Minimum Rating: {minRating || 'Any'}
            </label>
            <input
              type="range"
              min="0"
              max="9"
              step="1"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          {mediaType === 'movie' && (
            <div>
              <label className="text-xs text-muted font-medium block mb-1.5">
                Min Runtime: {minRuntime ? `${minRuntime}m` : 'Any'}
              </label>
              <input
                type="range"
                min="0"
                max="180"
                step="15"
                value={minRuntime}
                onChange={(e) => setMinRuntime(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <label className="text-xs text-muted font-medium block mb-1.5">Sort by</label>
            <div className="flex flex-wrap gap-2">
              {SORT_OPTIONS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSortBy(s.value)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    sortBy === s.value ? 'bg-accent/20 border border-accent text-accent-cyan' : 'bg-white/5 text-muted border border-transparent'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={applyFilters}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan px-7 py-3 text-sm font-bold shadow-glow"
          >
            <SearchIcon size={16} />
            {mediaType === 'movie' ? 'Find Movies' : 'Find TV Shows'}
          </motion.button>
        </div>
      </div>

      {!appliedFilters ? (
        <EmptyState
          title="Set your filters and discover something new."
          subtitle="Select genres and preferences above, then hit Find to search TMDB's full catalog."
        />
      ) : error ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : loading ? (
        <SkeletonRow count={12} />
      ) : !data?.results?.length ? (
        <EmptyState
          title="No results found."
          subtitle="Try another genre or adjust your filters."
          onReset={resetFilters}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
            {data.results.map((item) => (
              <MediaCard key={item.id} item={item} mediaType={mediaType} genreLookup={genreLookup} />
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
