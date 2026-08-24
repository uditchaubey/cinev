const PRIORITY_JOBS = [
  'Director',
  'Writer',
  'Screenplay',
  'Producer',
  'Executive Producer',
  'Original Music Composer',
  'Director of Photography',
  'Editor',
]

export default function CrewList({ crew = [] }) {
  const filtered = crew.filter((c) => PRIORITY_JOBS.includes(c.job))
  const seen = new Set()
  const unique = filtered.filter((c) => {
    const key = `${c.id}-${c.job}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  if (!unique.length) return <p className="text-muted text-sm">No crew information available.</p>

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4" role="list" aria-label="Crew">
      {unique.slice(0, 12).map((c) => (
        <div key={`${c.id}-${c.job}`} role="listitem" className="glass rounded-xl px-4 py-3">
          <p className="text-sm font-medium truncate">{c.name}</p>
          <p className="text-xs text-muted truncate">{c.job}</p>
        </div>
      ))}
    </div>
  )
}
