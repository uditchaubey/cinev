import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { User, Calendar, MapPin } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import MediaCard from '../components/MediaCard'
import { SkeletonHero, SkeletonText } from '../components/SkeletonCard'
import { ErrorState, EmptyState } from '../components/StateViews'
import { useTMDB } from '../hooks/useTMDB'
import { getPersonDetails, IMG } from '../services/tmdb'
import { formatDate, truncate } from '../utils/formatters'

export default function Person() {
  const { id } = useParams()
  const [bioExpanded, setBioExpanded] = useState(false)
  const { data: person, loading, error, refetch } = useTMDB(() => getPersonDetails(id), [id])

  if (loading) {
    return (
      <div className="pt-28 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
        <SkeletonHero />
        <div className="py-10">
          <SkeletonText lines={5} />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-28">
        <ErrorState error={error} onRetry={refetch} />
      </div>
    )
  }

  if (!person) return null

  const photo = IMG.profile(person.profile_path, 'w500')
  const credits = (person.combined_credits?.cast || [])
    .filter((c) => c.poster_path)
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))

  const crewCredits = (person.combined_credits?.crew || [])
    .filter((c) => c.poster_path)
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    .slice(0, 12)

  return (
    <PageTransition className="pt-28 pb-20 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col sm:flex-row gap-8 mb-14">
        <div className="w-40 sm:w-56 flex-shrink-0 mx-auto sm:mx-0">
          <div className="aspect-[2/3] rounded-2xl overflow-hidden bg-card ring-1 ring-white/10 shadow-2xl">
            {photo ? (
              <img src={photo} alt={person.name} className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-muted">
                <User size={48} />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">{person.name}</h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted mb-6">
            {person.known_for_department && <span>{person.known_for_department}</span>}
            {person.birthday && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} /> {formatDate(person.birthday)}
                {person.deathday ? ` – ${formatDate(person.deathday)}` : ''}
              </span>
            )}
            {person.place_of_birth && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} /> {person.place_of_birth}
              </span>
            )}
          </div>

          {person.biography ? (
            <div>
              <p className="text-gray-300 leading-relaxed max-w-3xl whitespace-pre-line">
                {bioExpanded ? person.biography : truncate(person.biography, 500)}
              </p>
              {person.biography.length > 500 && (
                <button
                  onClick={() => setBioExpanded((v) => !v)}
                  className="text-accent-cyan text-sm font-medium mt-2 hover:underline"
                >
                  {bioExpanded ? 'Show less' : 'Read more'}
                </button>
              )}
            </div>
          ) : (
            <p className="text-muted text-sm">No biography available.</p>
          )}
        </div>
      </div>

      <section className="mb-14">
        <h2 className="font-display text-2xl font-semibold mb-5">Known For</h2>
        {credits.length === 0 ? (
          <EmptyState title="No known-for credits available." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
            {credits.slice(0, 18).map((c) => (
              <MediaCard key={`${c.credit_id}`} item={c} mediaType={c.media_type} />
            ))}
          </div>
        )}
      </section>

      {crewCredits.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-semibold mb-5">Also Worked On</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {crewCredits.map((c) => (
              <MediaCard key={c.credit_id} item={c} mediaType={c.media_type} />
            ))}
          </div>
        </section>
      )}
    </PageTransition>
  )
}
