// Static TMDB genre id references (stable across the API) used for
// mood mapping and quick chip rendering before the live genre list loads.
export const MOVIE_GENRE_IDS = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  'Science Fiction': 878,
  Thriller: 53,
  War: 10752,
  Western: 37,
}

export const TV_GENRE_IDS = {
  Action: 10759,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Mystery: 9648,
  Romance: 10749,
  'Science Fiction': 10765,
  War: 10768,
  Western: 37,
}

export const MOODS = [
  { key: 'adrenaline', label: 'Adrenaline', icon: 'flame', genres: ['Action', 'Thriller'] },
  { key: 'mindbending', label: 'Mind Bending', icon: 'brain', genres: ['Mystery', 'Science Fiction', 'Thriller'] },
  { key: 'scary', label: 'Scary', icon: 'ghost', genres: ['Horror', 'Thriller'] },
  { key: 'romantic', label: 'Romantic', icon: 'heart', genres: ['Romance'] },
  { key: 'feelgood', label: 'Feel Good', icon: 'smile', genres: ['Comedy', 'Family'] },
  { key: 'emotional', label: 'Emotional', icon: 'cloud-rain', genres: ['Drama'] },
  { key: 'cosmic', label: 'Cosmic', icon: 'telescope', genres: ['Science Fiction', 'Adventure'] },
  { key: 'mystery', label: 'Mystery', icon: 'search', genres: ['Mystery', 'Crime'] },
  { key: 'epic', label: 'Epic', icon: 'trophy', genres: ['Adventure', 'War', 'History'] },
  { key: 'dramatic', label: 'Dramatic', icon: 'drama', genres: ['Drama', 'Crime'] },
]

export function moodToMovieGenreIds(moodKey) {
  const mood = MOODS.find((m) => m.key === moodKey)
  if (!mood) return []
  return mood.genres.map((g) => MOVIE_GENRE_IDS[g]).filter(Boolean)
}

export function moodToTVGenreIds(moodKey) {
  const mood = MOODS.find((m) => m.key === moodKey)
  if (!mood) return []
  return mood.genres.map((g) => TV_GENRE_IDS[g]).filter(Boolean)
}

export const ALL_GENRE_NAMES = Object.keys(MOVIE_GENRE_IDS)
