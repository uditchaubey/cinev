import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shuffle, RotateCcw, Star, Calendar, Film } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import GenreSelector from '../components/GenreSelector'
import Rating from '../components/Rating'
import { ErrorState } from '../components/StateViews'
import { useGenreLookup } from '../hooks/useGenreLookup'
import { discover } from '../services/tmdb'
import { IMG } from '../services/tmdb'
import { formatYear, getTitle, getDate } from '../utils/formatters'

const RATING_OPTIONS = [0, 5, 6, 7, 8]
const PERIOD_OPTIONS = [
  { label: 'Any time', value: '' },
  { label: 'Last 5 years', value: '5' },
  { label: 'Last 10 years', value: '10' },
  { label: 'Classics (20+ yrs)', value: 'classic' },
]

export default function Random() {
  const { movieGenres, tvGenres, movieLookup, tvLookup } = useGenreLookup()
  const [type, setType] = useState('movie') // movie | tv | both
  const [selectedGenres, setSelectedGenres] = useState([])
  const [minRating, setMinRating] = useState(0)
  const [period, setPeriod] = useState('')

  const [phase, setPhase] = useState('setup') // setup | rolling | result | error
  const [result, setResult] = useState(null)
  const [resultType, setResultType] = useState('movie')
  const [error, setError] = useState(null)

  const genreList = type === 'tv' ? tvGenres : movieGenres

  function toggleGenre(id) {
    setSelectedGenres((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]))
  }

  function buildDateParams(chosenType) {
    const currentYear = new Date().getFullYear()
    const field = chosenType === 'movie' ? 'primary_release_date' : 'first_air_date'
    if (period === '5') return { [`${field}.gte`]: `${currentYear - 5}-01-01` }
    if (period === '10') return { [`${field}.gte`]: `${currentYear - 10}-01-01` }
    if (period === 'classic') return { [`${field}.lte`]: `${currentYear - 20}-12-31` }
    return {}
  }

  async function spin() {
    setPhase('rolling')
    setError(null)
    try {
      const chosenType = type === 'both' ? (Math.random() > 0.5 ? 'movie' : 'tv') : type

      const params = {
        with_genres: selectedGenres.join(',') || undefined,
        'vote_average.gte': minRating || undefined,
        'vote_count.gte': 100,
        sort_by: 'popularity.desc',
        ...buildDateParams(chosenType),
      }

      // Pull a random page from the first ~20 pages of matching results for variety
      const firstPage = await discover(chosenType, { ...params, page: 1 })
      const totalPages = Math.min(firstPage.total_pages || 1, 20)
      const randomPage = Math.floor(Math.random() * totalPages) + 1

      const data = randomPage === 1 ? firstPage : await discover(chosenType, { ...params, page: randomPage })

      const pool = data.results?.filter((r) => r.poster_path)
      if (!pool || pool.length === 0) {
        setError({ message: 'No matches for these filters. Try loosening them.' })
        setPhase('error')
        return
      }

      const pick = pool[Math.floor(Math.random() * pool.length)]

      // dramatic pause for the "randomization" feel
      await new Promise((res) => setTimeout(res, 900))

      setResult(pick)
      setResultType(chosenType)
      setPhase('result')
    } catch (err) {
      setError(err)
      setPhase('error')
    }
  }

  function tryAgain() {
    setResult(null)
    setPhase('setup')
  }

  const genreLookup = resultType === 'tv' ? tvLookup : movieLookup

  return (
    <PageTransition className="pt-28 pb-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
      <header className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-cyan font-semibold mb-3">
          Feeling indecisive?
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">Surprise Me</h1>
        <p className="text-muted max-w-md mx-auto">
          Set a few preferences — or none at all — and let CineVerse pick your next watch.
        </p>
      </header>

      <AnimatePresence mode="wait">
        {phase === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 space-y-7"
          >
            <div>
              <h3 className="text-sm font-semibold mb-3">What are you looking for?</h3>
              <div className="flex gap-2">
                {[
                  { key: 'movie', label: 'Movie' },
                  { key: 'tv', label: 'TV Show' },
                  { key: 'both', label: 'Both' },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setType(t.key)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      type === t.key ? 'bg-accent text-white shadow-glow' : 'bg-white/5 text-muted hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {type !== 'both' && (
              <div>
                <h3 className="text-sm font-semibold mb-3">Genre (optional)</h3>
                <GenreSelector genres={genreList} selected={selectedGenres} onToggle={toggleGenre} />
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold mb-3">Minimum rating</h3>
              <div className="flex gap-2">
                {RATING_OPTIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      minRating === r ? 'bg-accent/20 border border-accent text-accent-cyan' : 'bg-white/5 border border-transparent text-muted'
                    }`}
                  >
                    {r === 0 ? 'Any' : `${r}+`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Release period</h3>
              <div className="flex flex-wrap gap-2">
                {PERIOD_OPTIONS.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPeriod(p.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      period === p.value ? 'bg-accent/20 border border-accent text-accent-cyan' : 'bg-white/5 border border-transparent text-muted'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={spin}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan px-8 py-4 text-base font-bold shadow-glow"
            >
              <Shuffle size={18} /> Surprise Me
            </motion.button>
          </motion.div>
        )}

        {phase === 'rolling' && (
          <motion.div
            key="rolling"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-24"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="mb-6 text-accent-cyan"
            >
              <Film size={56} strokeWidth={1.5} aria-hidden="true" />
            </motion.div>
            <p className="text-muted font-medium">Rolling the reel...</p>
          </motion.div>
        )}

        {phase === 'error' && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ErrorState error={error} onRetry={tryAgain} />
          </motion.div>
        )}

        {phase === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', damping: 18, stiffness: 200 }}
            className="glass-panel rounded-2xl overflow-hidden"
          >
            <div className="relative h-64 sm:h-80">
              {result.backdrop_path ? (
                <img src={IMG.backdrop(result.backdrop_path)} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-bg-secondary" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
            </div>

            <div className="p-6 sm:p-8 -mt-16 relative flex flex-col sm:flex-row gap-6">
              <img
                src={IMG.poster(result.poster_path, 'w342')}
                alt={getTitle(result)}
                className="w-32 sm:w-40 rounded-xl shadow-2xl ring-1 ring-white/10 flex-shrink-0"
              />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-wide text-accent-cyan font-semibold mb-1">
                  {resultType === 'movie' ? 'Movie Pick' : 'TV Pick'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">{getTitle(result)}</h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-4">
                  <Rating value={result.vote_average} size="md" />
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} /> {formatYear(getDate(result))}
                  </span>
                  {(result.genre_ids || []).length > 0 && (
                    <span>{result.genre_ids.map((id) => genreLookup[id]).filter(Boolean).slice(0, 3).join(' · ')}</span>
                  )}
                </div>
                <p className="text-sm text-gray-300 line-clamp-4 mb-6">{result.overview}</p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/${resultType}/${result.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={spin}
                    className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
                  >
                    <RotateCcw size={15} /> Try Again
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
