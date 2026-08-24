const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = (import.meta.env.VITE_TMDB_API_KEY || '').trim()

export const IMG = {
  poster: (path, size = 'w500') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
  backdrop: (path, size = 'w1280') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
  profile: (path, size = 'w300') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
  logo: (path, size = 'w200') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : null,
}

export class TMDBError extends Error {
  constructor(message, status, code) {
    super(message)
    this.name = 'TMDBError'
    this.status = status
    this.code = code
  }
}

export function hasApiKey() {
  return Boolean(
    API_KEY &&
    API_KEY.length > 4 &&
    API_KEY !== 'YOUR_TMDB_API_KEY'
  )
}

// --- lightweight in-memory cache (avoids duplicate requests within a session) ---
const cache = new Map()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes
const inflight = new Map()

function cacheKey(path, params) {
  return `${path}?${JSON.stringify(params)}`
}

async function request(path, params = {}) {
  if (!hasApiKey()) {
    throw new TMDBError(
      'No TMDB API key configured. Add VITE_TMDB_API_KEY to your Vercel Environment Variables.',
      401,
      'NO_API_KEY'
    )
  }

  const key = cacheKey(path, params)
  const cached = cache.get(key)
  if (cached && Date.now() - cached.time < CACHE_TTL) {
    return cached.data
  }

  if (inflight.has(key)) {
    return inflight.get(key)
  }

  const url = new URL(BASE_URL + path)
  url.searchParams.set('api_key', API_KEY)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
  })

  const promise = (async () => {
    let res
    try {
      res = await fetch(url.toString(), {
        headers: {
          accept: 'application/json',
        },
      })
    } catch (networkErr) {
      throw new TMDBError('Network error while reaching TMDB.', 0, 'NETWORK_ERROR')
    }

    if (!res.ok) {
      let message = `TMDB request failed (${res.status}).`
      try {
        const body = await res.json()
        if (body?.status_message) message = body.status_message
      } catch {
        // ignore parse failure
      }
      if (res.status === 401) {
        throw new TMDBError('Invalid TMDB API key.', 401, 'UNAUTHORIZED')
      }
      throw new TMDBError(message, res.status, 'API_ERROR')
    }

    const data = await res.json()
    cache.set(key, { data, time: Date.now() })
    return data
  })()

  inflight.set(key, promise)
  try {
    return await promise
  } finally {
    inflight.delete(key)
  }
}

// --- Genres ---
export async function getMovieGenres() {
  const data = await request('/genre/movie/list')
  return data.genres
}

export async function getTVGenres() {
  const data = await request('/genre/tv/list')
  return data.genres
}

// --- Trending ---
export const getTrending = (mediaType = 'all', window = 'day', page = 1) =>
  request(`/trending/${mediaType}/${window}`, { page })

// --- Movies ---
export const getPopularMovies = (page = 1, region) =>
  request('/movie/popular', { page, region })
export const getTopRatedMovies = (page = 1, region) =>
  request('/movie/top_rated', { page, region })
export const getNowPlayingMovies = (page = 1, region) =>
  request('/movie/now_playing', { page, region })
export const getUpcomingMovies = (page = 1, region) =>
  request('/movie/upcoming', { page, region })
export const getMovieDetails = (id) =>
  request(`/movie/${id}`, { append_to_response: 'credits,videos,similar,watch/providers,keywords' })
export const getMoviesByGenre = (genreIds, page = 1, extra = {}) =>
  request('/discover/movie', {
    with_genres: genreIds,
    page,
    ...extra,
  })

// --- TV ---
export const getPopularTV = (page = 1) => request('/tv/popular', { page })
export const getTopRatedTV = (page = 1) => request('/tv/top_rated', { page })
export const getAiringTodayTV = (page = 1) => request('/tv/airing_today', { page })
export const getOnTheAirTV = (page = 1) => request('/tv/on_the_air', { page })
export const getTVDetails = (id) =>
  request(`/tv/${id}`, { append_to_response: 'credits,videos,similar,watch/providers,keywords' })
export const getTVByGenre = (genreIds, page = 1, extra = {}) =>
  request('/discover/tv', {
    with_genres: genreIds,
    page,
    ...extra,
  })

// --- Discover (generic, movie or tv) ---
export const discover = (mediaType, params = {}) =>
  request(`/discover/${mediaType === 'tv' ? 'tv' : 'movie'}`, params)

// --- Search ---
export const searchMulti = (query, page = 1) =>
  request('/search/multi', { query, page, include_adult: false })
export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page, include_adult: false })
export const searchTV = (query, page = 1) =>
  request('/search/tv', { query, page, include_adult: false })
export const searchPeople = (query, page = 1) =>
  request('/search/person', { query, page, include_adult: false })

// --- People ---
export const getPersonDetails = (id) =>
  request(`/person/${id}`, { append_to_response: 'combined_credits,images' })
export const getPopularPeople = (page = 1) => request('/person/popular', { page })

// --- Shared helpers ---
export const getCredits = (mediaType, id) => request(`/${mediaType}/${id}/credits`)
export const getVideos = (mediaType, id) => request(`/${mediaType}/${id}/videos`)
export const getWatchProviders = (mediaType, id) => request(`/${mediaType}/${id}/watch/providers`)
export const getSimilar = (mediaType, id, page = 1) =>
  request(`/${mediaType}/${id}/similar`, { page })
export const getRecommendations = (mediaType, id, page = 1) =>
  request(`/${mediaType}/${id}/recommendations`, { page })

export const REGIONS = [
  { code: 'IN', label: 'India' },
  { code: 'US', label: 'United States' },
  { code: 'GB', label: 'United Kingdom' },
  { code: 'CA', label: 'Canada' },
  { code: 'AU', label: 'Australia' },
  { code: 'DE', label: 'Germany' },
  { code: 'FR', label: 'France' },
  { code: 'JP', label: 'Japan' },
]

export const LANGUAGES = [
  { code: 'hi', label: 'Hindi' },
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'kn', label: 'Kannada' },
  { code: 'bn', label: 'Bengali' },
  { code: 'mr', label: 'Marathi' },
]
