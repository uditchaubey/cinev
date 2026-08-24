import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Heart, Bookmark, Star, Clock, Calendar, Tv2, Film } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import CastList from '../components/CastList'
import CrewList from '../components/CrewList'
import TrailerModal from '../components/TrailerModal'
import ProviderList from '../components/ProviderList'
import MediaCard from '../components/MediaCard'
import Rating from '../components/Rating'
import { SkeletonHero, SkeletonText, SkeletonCast } from '../components/SkeletonCard'
import { ErrorState } from '../components/StateViews'
import { useTMDB } from '../hooks/useTMDB'
import { useApp } from '../context/AppContext'
import { getMovieDetails, getTVDetails, IMG } from '../services/tmdb'
import { formatDate, formatRuntime, formatMoney, getTitle } from '../utils/formatters'

export default function Details({ mediaType }) {
  const { id } = useParams()
  const [trailer, setTrailer] = useState(null)
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist } = useApp()

  const fetcher = mediaType === 'tv' ? getTVDetails : getMovieDetails
  const { data: item, loading, error, refetch } = useTMDB(() => fetcher(id), [mediaType, id])

  if (loading) {
    return (
      <div className="pt-16">
        <SkeletonHero />
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-10 space-y-4">
          <SkeletonText lines={4} />
          <SkeletonCast />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-28">
        <ErrorState error={error} onRetry={refetch} />
      </div>
    )
  }

  if (!item) return null

  const title = getTitle(item)
  const trailerVideo =
    item.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
    item.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    item.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Teaser') ||
    item.videos?.results?.find((v) => v.site === 'YouTube' && v.type === 'Featurette')

  const fav = isFavorite(item.id, mediaType)
  const inList = isInWatchlist(item.id, mediaType)
  const providers = item['watch/providers']
  const similar = item.similar?.results?.slice(0, 12) || []

  return (
    <PageTransition>
      <TrailerModal video={trailer} onClose={() => setTrailer(null)} />

      {/* Backdrop hero */}
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        {item.backdrop_path ? (
          <img
            src={IMG.backdrop(item.backdrop_path, 'original')}
            alt=""
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="h-full w-full bg-bg-secondary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/90 via-bg/10 to-transparent" />

        <div className="relative z-10 h-full flex items-end">
          <div className="mx-auto max-w-[1600px] w-full px-4 sm:px-6 lg:px-10 pb-12 flex flex-col sm:flex-row gap-6 sm:items-end">
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              src={IMG.poster(item.poster_path, 'w500')}
              alt={title}
              className="hidden sm:block w-40 lg:w-52 rounded-xl shadow-2xl ring-1 ring-white/10 flex-shrink-0"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-2xl"
            >
              {item.tagline && (
                <p className="text-accent-cyan text-sm font-medium italic mb-2">{item.tagline}</p>
              )}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                {title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted mb-5">
                <Rating value={item.vote_average} voteCount={item.vote_count} size="md" />
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} /> {formatDate(item.release_date || item.first_air_date)}
                </span>
                {item.runtime ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} /> {formatRuntime(item.runtime)}
                  </span>
                ) : item.number_of_seasons ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Tv2 size={14} /> {item.number_of_seasons} season{item.number_of_seasons > 1 ? 's' : ''} ·{' '}
                    {item.number_of_episodes} episodes
                  </span>
                ) : null}
                {item.status && <span>{item.status}</span>}
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {item.genres?.map((g) => (
                  <span key={g.id} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                    {g.name}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {trailerVideo && (
                  <button
                    onClick={() => setTrailer(trailerVideo)}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
                  >
                    <Play size={16} fill="black" /> Watch Trailer
                  </button>
                )}
                <button
                  onClick={() => toggleFavorite(item, mediaType)}
                  aria-pressed={fav}
                  className={`inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-colors ${
                    fav ? 'text-rose-400' : 'hover:bg-white/10'
                  }`}
                >
                  <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
                  {fav ? 'In Favorites' : 'Add to Favorites'}
                </button>
                <button
                  onClick={() => toggleWatchlist(item, mediaType)}
                  aria-pressed={inList}
                  className={`inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold transition-colors ${
                    inList ? 'text-accent-cyan' : 'hover:bg-white/10'
                  }`}
                >
                  <Bookmark size={16} fill={inList ? 'currentColor' : 'none'} />
                  {inList ? 'On Watchlist' : 'Add to Watchlist'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-14 space-y-14">
        {/* Synopsis */}
        <section>
          <h2 className="font-display text-2xl font-semibold mb-4">Synopsis</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            {item.overview || 'No synopsis available.'}
          </p>
          {(item.budget > 0 || item.revenue > 0) && (
            <div className="flex flex-wrap gap-8 mt-6">
              {item.budget > 0 && (
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-1">Budget</p>
                  <p className="font-semibold">{formatMoney(item.budget)}</p>
                </div>
              )}
              {item.revenue > 0 && (
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide mb-1">Revenue</p>
                  <p className="font-semibold">{formatMoney(item.revenue)}</p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Cast */}
        <section>
          <h2 className="font-display text-2xl font-semibold mb-4">Cast</h2>
          <CastList cast={item.credits?.cast} />
        </section>

        {/* Crew */}
        <section>
          <h2 className="font-display text-2xl font-semibold mb-4">Crew</h2>
          <CrewList crew={item.credits?.crew} />
        </section>

        {/* Production */}
        {item.production_companies?.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-semibold mb-4">Production</h2>
            <div className="flex flex-wrap gap-4 items-center">
              {item.production_companies.map((c) => (
                <div key={c.id} className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                  {c.logo_path ? (
                    <img src={IMG.logo(c.logo_path)} alt={c.name} className="h-6 object-contain" />
                  ) : (
                    <Film size={16} className="text-muted" />
                  )}
                  <span className="text-sm">{c.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Where to watch */}
        <section>
          <h2 className="font-display text-2xl font-semibold mb-4">Where to Watch</h2>
          <ProviderList providersData={providers} />
        </section>

        {/* Similar */}
        {similar.length > 0 && (
          <section>
            <h2 className="font-display text-2xl font-semibold mb-4">
              Similar {mediaType === 'movie' ? 'Movies' : 'Shows'}
            </h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {similar.map((s) => (
                <MediaCard key={s.id} item={s} mediaType={mediaType} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  )
}
