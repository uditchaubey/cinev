import { createContext, useContext, useMemo, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [region, setRegion] = useLocalStorage('cv_region', 'IN')
  const [favorites, setFavorites] = useLocalStorage('cv_favorites', [])
  const [watchlist, setWatchlist] = useLocalStorage('cv_watchlist', [])

  const isFavorite = useCallback(
    (id, mediaType) => favorites.some((f) => f.id === id && f.media_type === mediaType),
    [favorites]
  )
  const isInWatchlist = useCallback(
    (id, mediaType) => watchlist.some((f) => f.id === id && f.media_type === mediaType),
    [watchlist]
  )

  const toggleFavorite = useCallback(
    (item, mediaType) => {
      setFavorites((prev) => {
        const exists = prev.some((f) => f.id === item.id && f.media_type === mediaType)
        if (exists) return prev.filter((f) => !(f.id === item.id && f.media_type === mediaType))
        return [{ ...item, media_type: mediaType, __addedAt: Date.now() }, ...prev]
      })
    },
    [setFavorites]
  )

  const toggleWatchlist = useCallback(
    (item, mediaType) => {
      setWatchlist((prev) => {
        const exists = prev.some((f) => f.id === item.id && f.media_type === mediaType)
        if (exists) return prev.filter((f) => !(f.id === item.id && f.media_type === mediaType))
        return [{ ...item, media_type: mediaType, __addedAt: Date.now() }, ...prev]
      })
    },
    [setWatchlist]
  )

  const value = useMemo(
    () => ({
      region,
      setRegion,
      favorites,
      watchlist,
      isFavorite,
      isInWatchlist,
      toggleFavorite,
      toggleWatchlist,
    }),
    [region, favorites, watchlist, isFavorite, isInWatchlist, toggleFavorite, toggleWatchlist, setRegion]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
