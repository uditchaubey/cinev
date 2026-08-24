import { useEffect, useRef, useState, useCallback } from 'react'
import { hasApiKey, TMDBError } from '../services/tmdb'

/**
 * Generic data-fetching hook for TMDB service functions.
 * fetcher: () => Promise<data>
 * deps: dependency array — refetches when these change
 */
export function useTMDB(fetcher, deps = [], { skip = false } = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(!skip)
  const [error, setError] = useState(null)
  const requestId = useRef(0)

  const run = useCallback(() => {
    if (skip) return
    if (!hasApiKey()) {
      setError(new TMDBError('Missing TMDB API key.', 401, 'NO_API_KEY'))
      setLoading(false)
      return
    }
    const id = ++requestId.current
    setLoading(true)
    setError(null)
    fetcher()
      .then((res) => {
        if (id === requestId.current) {
          setData(res)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (id === requestId.current) {
          setError(err)
          setLoading(false)
        }
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error, refetch: run }
}

export function useDebouncedValue(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
