import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import MediaCard from '../components/MediaCard'
import { EmptyState } from '../components/StateViews'
import { useApp } from '../context/AppContext'

const SORTS = [
  { key: 'recent', label: 'Recently Added' },
  { key: 'rating', label: 'Rating' },
  { key: 'year', label: 'Release Year' },
]

export default function Watchlist() {
  const { watchlist, favorites } = useApp()
  const [tab, setTab] = useState('watchlist')
  const [sort, setSort] = useState('recent')

  const source = tab === 'watchlist' ? watchlist : favorites

  const sorted = useMemo(() => {
    const list = [...source]
    if (sort === 'rating') return list.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0))
    if (sort === 'year')
      return list.sort((a, b) => {
        const ay = (a.release_date || a.first_air_date || '').slice(0, 4)
        const by = (b.release_date || b.first_air_date || '').slice(0, 4)
        return (by || '0') - (ay || '0')
      })
    return list.sort((a, b) => (b.__addedAt || 0) - (a.__addedAt || 0))
  }, [source, sort])

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2">My List</h1>
        <p className="text-muted">Everything you've saved, stored right in your browser — no login needed.</p>
      </header>

      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <div className="flex gap-2">
          {[
            { key: 'watchlist', label: `Watchlist (${watchlist.length})` },
            { key: 'favorites', label: `Favorites (${favorites.length})` },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === t.key ? 'bg-accent text-white shadow-glow' : 'bg-white/5 text-muted hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {source.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">Sort:</span>
            {SORTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                className={`text-xs px-3 py-1.5 rounded-full transition-colors ${
                  sort === s.key ? 'bg-white/10 text-white' : 'text-muted hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title={tab === 'watchlist' ? 'Your watchlist is empty.' : 'No favorites yet.'}
          subtitle="Tap the bookmark or heart icon on any title to save it here."
        />
      ) : (
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
          {sorted.map((item) => (
            <MediaCard key={`${item.media_type}-${item.id}`} item={item} mediaType={item.media_type} />
          ))}
        </motion.div>
      )}
    </PageTransition>
  )
}
