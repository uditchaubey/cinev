import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import MediaCard from './MediaCard'
import { SkeletonRow } from './SkeletonCard'
import { ErrorState } from './StateViews'

export default function MovieRow({ title, items, mediaType, loading, error, onRetry, genreLookup, seeAllHref }) {
  const scrollerRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  function updateArrows() {
    const el = scrollerRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    updateArrows()
  }, [items])

  function scrollBy(dir) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  if (error) {
    return (
      <section className="py-6">
        <h2 className="font-display text-xl sm:text-2xl font-semibold px-4 sm:px-6 lg:px-10 mb-4">{title}</h2>
        <ErrorState error={error} onRetry={onRetry} />
      </section>
    )
  }

  return (
    <section className="py-6 relative" aria-label={title}>
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 mb-4">
        <h2 className="font-display text-xl sm:text-2xl font-semibold">{title}</h2>
        <div className="flex items-center gap-2">
          {seeAllHref && (
            <Link to={seeAllHref} className="text-xs font-medium text-accent-cyan hover:underline mr-2">
              See all
            </Link>
          )}
          <button
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollBy(-1)}
            disabled={!canScrollLeft}
            className="h-8 w-8 rounded-full glass flex items-center justify-center disabled:opacity-30 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollBy(1)}
            disabled={!canScrollRight}
            className="h-8 w-8 rounded-full glass flex items-center justify-center disabled:opacity-30 hover:bg-white/10 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {loading ? (
        <SkeletonRow />
      ) : !items || items.length === 0 ? (
        <p className="px-4 sm:px-6 lg:px-10 text-muted text-sm">Nothing to show here right now.</p>
      ) : (
        <motion.div
          ref={scrollerRef}
          onScroll={updateArrows}
          className="flex gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-10 pb-2 scroll-smooth"
        >
          {items.map((item) => (
            <MediaCard key={`${item.id}-${item.media_type || mediaType}`} item={item} mediaType={mediaType || item.media_type} genreLookup={genreLookup} />
          ))}
        </motion.div>
      )}
    </section>
  )
}
