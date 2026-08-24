import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart, Bookmark, Info, Film, Tv } from 'lucide-react'
import { IMG } from '../services/tmdb'
import { formatYear, getTitle, getDate } from '../utils/formatters'
import Rating from './Rating'
import { useApp } from '../context/AppContext'

export default function MediaCard({ item, mediaType, genreLookup = {} }) {
  const { isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist } = useApp()
  const type = mediaType || item.media_type || (item.title ? 'movie' : 'tv')
  if (type === 'person') return null

  const poster = IMG.poster(item.poster_path, 'w342')
  const title = getTitle(item)
  const year = formatYear(getDate(item))
  const fav = isFavorite(item.id, type)
  const inList = isInWatchlist(item.id, type)

  const genreNames = (item.genre_ids || [])
    .slice(0, 2)
    .map((id) => genreLookup[id])
    .filter(Boolean)

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex-shrink-0 w-[150px] sm:w-[170px] md:w-[190px]"
    >
      <Link
        to={`/${type}/${item.id}`}
        aria-label={`View details for ${title}`}
        className="block relative aspect-[2/3] rounded-xl overflow-hidden bg-card ring-1 ring-white/5 shadow-lg"
      >
        {poster ? (
          <img
            src={poster}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-bg-secondary text-muted gap-2 p-3 text-center">
            {type === 'movie' ? <Film size={28} /> : <Tv size={28} />}
            <span className="text-xs">{title}</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {item.overview && (
            <p className="text-[11px] text-gray-200 line-clamp-3 mb-2">{item.overview}</p>
          )}
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-cyan">
            <Info size={12} /> View Details
          </span>
        </div>

        <div className="absolute top-2 left-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              toggleFavorite(item, type)
            }}
            aria-pressed={fav}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className={`h-7 w-7 rounded-full glass flex items-center justify-center transition-colors ${
              fav ? 'text-rose-400' : 'text-white hover:text-rose-400'
            }`}
          >
            <Heart size={13} fill={fav ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              toggleWatchlist(item, type)
            }}
            aria-pressed={inList}
            aria-label={inList ? 'Remove from watchlist' : 'Add to watchlist'}
            className={`h-7 w-7 rounded-full glass flex items-center justify-center transition-colors ${
              inList ? 'text-accent-cyan' : 'text-white hover:text-accent-cyan'
            }`}
          >
            <Bookmark size={13} fill={inList ? 'currentColor' : 'none'} />
          </button>
        </div>
      </Link>

      <div className="mt-2.5 px-0.5">
        <Link to={`/${type}/${item.id}`} className="block">
          <h4 className="text-sm font-medium truncate group-hover:text-accent-cyan transition-colors">
            {title}
          </h4>
        </Link>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-muted">{year}</span>
          <Rating value={item.vote_average} size="sm" />
        </div>
        {genreNames.length > 0 && (
          <p className="text-[11px] text-muted mt-1 truncate">{genreNames.join(' · ')}</p>
        )}
      </div>
    </motion.div>
  )
}
