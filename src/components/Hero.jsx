import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Info, Shuffle } from 'lucide-react'
import { IMG } from '../services/tmdb'
import { getTitle, formatYear, formatRuntime, getDate } from '../utils/formatters'
import { SkeletonHero } from './SkeletonCard'
import { ErrorState } from './StateViews'
import Rating from './Rating'

export default function Hero({ items, loading, error, onRetry, genreLookup = {} }) {
  const [index, setIndex] = useState(0)
  const list = items?.slice(0, 6) || []

  useEffect(() => {
    if (list.length < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % list.length), 7000)
    return () => clearInterval(t)
  }, [list.length])

  if (loading) return <SkeletonHero />
  if (error)
    return (
      <div className="pt-20">
        <ErrorState error={error} onRetry={onRetry} />
      </div>
    )
  if (!list.length) return null

  const item = list[index]
  const type = item.media_type || (item.title ? 'movie' : 'tv')
  const title = getTitle(item)
  const genres = (item.genre_ids || []).map((id) => genreLookup[id]).filter(Boolean).slice(0, 3)

  return (
    <section className="relative h-[86vh] min-h-[560px] w-full overflow-hidden" aria-label="Featured content">
      <AnimatePresence mode="sync">
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1 }}
          className="absolute inset-0"
        >
          <motion.img
            src={IMG.backdrop(item.backdrop_path, 'original')}
            alt=""
            initial={{ scale: 1 }}
            animate={{ scale: 1.12 }}
            transition={{ duration: 9, ease: 'linear' }}
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-end">
        <div className="mx-auto max-w-[1600px] w-full px-4 sm:px-6 lg:px-10 pb-16 sm:pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id + '-copy'}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <p className="uppercase tracking-[0.3em] text-xs font-semibold text-accent-cyan mb-4">
                {index === 0 ? 'Your next obsession' : type === 'movie' ? 'Featured film' : 'Featured series'}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-4">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted mb-4">
                <Rating value={item.vote_average} size="md" />
                <span>{formatYear(getDate(item))}</span>
                {item.runtime && <span>{formatRuntime(item.runtime)}</span>}
                {genres.length > 0 && <span>{genres.join(' · ')}</span>}
              </div>
              <p className="text-sm sm:text-base text-gray-200/90 line-clamp-3 mb-8 max-w-xl">
                {item.overview}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/${type}/${item.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  <Play size={16} fill="black" /> Watch
                </Link>
                <Link
                  to={`/${type}/${item.id}`}
                  className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  <Info size={16} /> Details
                </Link>
                <Link
                  to="/random"
                  className="inline-flex items-center gap-2 rounded-full bg-accent/20 border border-accent/40 text-accent-cyan px-6 py-3 text-sm font-semibold hover:bg-accent/30 transition-colors"
                >
                  <Shuffle size={16} /> Random
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {list.length > 1 && (
            <div className="flex gap-2 mt-10" role="tablist" aria-label="Featured items">
              {list.map((l, i) => (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${getTitle(l)}`}
                  onClick={() => setIndex(i)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    i === index ? 'w-8 bg-accent-cyan' : 'w-4 bg-white/25 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
