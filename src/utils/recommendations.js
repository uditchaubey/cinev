// CineVerse Picks — a transparent, frontend-only scoring model.
// This is NOT an AI recommendation system; it's a weighted heuristic
// over data TMDB already gives us.
//
// Weighting:
//   genre match     35%
//   rating          30%
//   popularity      15%
//   vote count      10%
//   release recency 10%

function normalize(value, max) {
  if (!max) return 0
  return Math.min(value / max, 1)
}

export function scoreItem(item, { favoriteGenreIds = [], maxPopularity = 1000, maxVoteCount = 20000 } = {}) {
  const itemGenres = item.genre_ids || (item.genres || []).map((g) => g.id)
  const genreMatches = itemGenres.filter((g) => favoriteGenreIds.includes(g)).length
  const genreScore = favoriteGenreIds.length
    ? normalize(genreMatches, Math.min(favoriteGenreIds.length, itemGenres.length || 1))
    : 0.5

  const ratingScore = normalize(item.vote_average || 0, 10)
  const popularityScore = normalize(item.popularity || 0, maxPopularity)
  const voteCountScore = normalize(item.vote_count || 0, maxVoteCount)

  const year = Number((item.release_date || item.first_air_date || '').slice(0, 4))
  const currentYear = new Date().getFullYear()
  const age = year ? currentYear - year : 30
  const recencyScore = age <= 0 ? 1 : normalize(1, Math.log2(age + 2))

  const total =
    genreScore * 0.35 +
    ratingScore * 0.3 +
    popularityScore * 0.15 +
    voteCountScore * 0.1 +
    recencyScore * 0.1

  return Math.round(total * 100)
}

export function rankItems(items, opts) {
  return [...items]
    .map((item) => ({ item, score: scoreItem(item, opts) }))
    .sort((a, b) => b.score - a.score)
    .map((entry) => ({ ...entry.item, __score: entry.score }))
}

export function deriveFavoriteGenreIds(favorites = []) {
  const counts = {}
  favorites.forEach((f) => {
    ;(f.genre_ids || []).forEach((g) => {
      counts[g] = (counts[g] || 0) + 1
    })
  })
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => Number(id))
}
