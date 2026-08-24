import { useEffect, useState } from 'react'
import { getMovieGenres, getTVGenres, hasApiKey } from '../services/tmdb'

let cachedMovie = null
let cachedTV = null

export function useGenreLookup() {
  const [movieGenres, setMovieGenres] = useState(cachedMovie || [])
  const [tvGenres, setTVGenres] = useState(cachedTV || [])

  useEffect(() => {
    if (!hasApiKey()) return
    if (!cachedMovie) {
      getMovieGenres()
        .then((g) => {
          cachedMovie = g
          setMovieGenres(g)
        })
        .catch(() => {})
    }
    if (!cachedTV) {
      getTVGenres()
        .then((g) => {
          cachedTV = g
          setTVGenres(g)
        })
        .catch(() => {})
    }
  }, [])

  const movieLookup = Object.fromEntries(movieGenres.map((g) => [g.id, g.name]))
  const tvLookup = Object.fromEntries(tvGenres.map((g) => [g.id, g.name]))

  return { movieGenres, tvGenres, movieLookup, tvLookup }
}
