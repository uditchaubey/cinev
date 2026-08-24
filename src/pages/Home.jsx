import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import MovieRow from '../components/MovieRow'
import PopularActorsRow from '../components/PopularActorsRow'
import MoodSelector from '../components/MoodSelector'
import { useTMDB } from '../hooks/useTMDB'
import { useGenreLookup } from '../hooks/useGenreLookup'
import { useApp } from '../context/AppContext'
import {
  getTrending,
  getPopularMovies,
  getPopularTV,
  getTopRatedMovies,
  getTopRatedTV,
  getNowPlayingMovies,
  getUpcomingMovies,
  getPopularPeople,
  discover,
} from '../services/tmdb'
import { moodToMovieGenreIds } from '../utils/genres'
import { deriveFavoriteGenreIds, rankItems } from '../utils/recommendations'

export default function Home() {
  const { region, favorites } = useApp()
  const { movieLookup, tvLookup } = useGenreLookup()
  const navigate = useNavigate()
  const [mood, setMood] = useState(null)

  const trendingDay = useTMDB(() => getTrending('all', 'day'), [])
  const trendingWeek = useTMDB(() => getTrending('all', 'week'), [])
  const popularMovies = useTMDB(() => getPopularMovies(1, region), [region])
  const popularTV = useTMDB(() => getPopularTV(), [])
  const topRatedMovies = useTMDB(() => getTopRatedMovies(1, region), [region])
  const topRatedTV = useTMDB(() => getTopRatedTV(), [])
  const nowPlaying = useTMDB(() => getNowPlayingMovies(1, region), [region])
  const upcoming = useTMDB(() => getUpcomingMovies(1, region), [region])
  const popularPeople = useTMDB(() => getPopularPeople(), [])

  const moodGenres = mood ? moodToMovieGenreIds(mood) : []
  const moodResults = useTMDB(
    () => discover('movie', { with_genres: moodGenres.join(','), sort_by: 'popularity.desc' }),
    [mood],
    { skip: !mood }
  )

  const favoriteGenreIds = deriveFavoriteGenreIds(favorites)
  const recommendedSource = useTMDB(
    () => discover('movie', { sort_by: 'popularity.desc', 'vote_count.gte': 200 }),
    [],
    { skip: favoriteGenreIds.length === 0 }
  )
  const recommendedItems = recommendedSource.data
    ? rankItems(recommendedSource.data.results, { favoriteGenreIds }).slice(0, 20)
    : []

  const withType = (data, type) =>
    data?.results?.map((r) => ({ ...r, media_type: r.media_type || type })) || []

  return (
    <PageTransition>
      <Hero
        items={trendingDay.data?.results?.filter((r) => r.backdrop_path)}
        loading={trendingDay.loading}
        error={trendingDay.error}
        onRetry={trendingDay.refetch}
        genreLookup={{ ...movieLookup, ...tvLookup }}
      />

      {/* Mood section */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-accent-cyan font-semibold mb-3">
            CineVerse Picks
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">What are you in the mood for?</h2>
          <p className="text-muted mt-3 max-w-lg mx-auto">
            Pick a feeling. We'll map it to the genres that match it and pull real results from TMDB.
          </p>
        </div>
        <MoodSelector selected={mood} onSelect={(m) => setMood(m === mood ? null : m)} />

        {mood && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-10"
          >
            <MovieRow
              title="Matches for your mood"
              items={moodResults.data?.results?.map((r) => ({ ...r, media_type: 'movie' }))}
              mediaType="movie"
              loading={moodResults.loading}
              error={moodResults.error}
              onRetry={moodResults.refetch}
              genreLookup={movieLookup}
            />
          </motion.div>
        )}
      </section>

      {recommendedItems.length > 0 && (
        <MovieRow
          title="Recommended For You"
          items={recommendedItems.map((r) => ({ ...r, media_type: 'movie' }))}
          mediaType="movie"
          loading={recommendedSource.loading}
          error={recommendedSource.error}
          onRetry={recommendedSource.refetch}
          genreLookup={movieLookup}
        />
      )}

      <MovieRow
        title="Trending Today"
        items={withType(trendingDay.data, 'movie')}
        loading={trendingDay.loading}
        error={trendingDay.error}
        onRetry={trendingDay.refetch}
        genreLookup={{ ...movieLookup, ...tvLookup }}
        seeAllHref="/trending"
      />
      <MovieRow
        title="Trending This Week"
        items={withType(trendingWeek.data, 'movie')}
        loading={trendingWeek.loading}
        error={trendingWeek.error}
        onRetry={trendingWeek.refetch}
        genreLookup={{ ...movieLookup, ...tvLookup }}
        seeAllHref="/trending"
      />
      <MovieRow
        title="Popular Movies"
        items={withType(popularMovies.data, 'movie')}
        mediaType="movie"
        loading={popularMovies.loading}
        error={popularMovies.error}
        onRetry={popularMovies.refetch}
        genreLookup={movieLookup}
        seeAllHref="/movies"
      />
      <MovieRow
        title="Popular TV Shows"
        items={withType(popularTV.data, 'tv')}
        mediaType="tv"
        loading={popularTV.loading}
        error={popularTV.error}
        onRetry={popularTV.refetch}
        genreLookup={tvLookup}
        seeAllHref="/tv"
      />
      <MovieRow
        title="Top Rated Movies"
        items={withType(topRatedMovies.data, 'movie')}
        mediaType="movie"
        loading={topRatedMovies.loading}
        error={topRatedMovies.error}
        onRetry={topRatedMovies.refetch}
        genreLookup={movieLookup}
      />
      <MovieRow
        title="Top Rated TV Shows"
        items={withType(topRatedTV.data, 'tv')}
        mediaType="tv"
        loading={topRatedTV.loading}
        error={topRatedTV.error}
        onRetry={topRatedTV.refetch}
        genreLookup={tvLookup}
      />
      <MovieRow
        title="Now Playing"
        items={withType(nowPlaying.data, 'movie')}
        mediaType="movie"
        loading={nowPlaying.loading}
        error={nowPlaying.error}
        onRetry={nowPlaying.refetch}
        genreLookup={movieLookup}
      />
      <MovieRow
        title="Upcoming"
        items={withType(upcoming.data, 'movie')}
        mediaType="movie"
        loading={upcoming.loading}
        error={upcoming.error}
        onRetry={upcoming.refetch}
        genreLookup={movieLookup}
      />

      <PopularActorsRow
        people={popularPeople.data?.results}
        loading={popularPeople.loading}
        error={popularPeople.error}
        onRetry={popularPeople.refetch}
      />

      {/* Browse by genre */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">Browse By Genre</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {Object.entries(movieLookup).map(([id, name]) => (
            <button
              key={id}
              onClick={() => navigate(`/discover?genres=${id}`)}
              className="glass rounded-xl px-4 py-6 text-sm font-semibold hover:bg-white/10 hover:-translate-y-1 transition-all text-left"
            >
              {name}
            </button>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}
