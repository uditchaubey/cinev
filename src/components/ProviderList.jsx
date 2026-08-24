import { IMG, REGIONS } from '../services/tmdb'
import { useApp } from '../context/AppContext'

function ProviderRow({ label, providers, link }) {
  if (!providers?.length) return null
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-muted font-semibold mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-3">
        {providers.map((p) => {
          const logo = IMG.logo(p.logo_path, 'w92')
          const content = (
            <div className="flex items-center gap-2 glass rounded-xl px-3 py-2 hover:bg-white/10 transition-colors">
              {logo && <img src={logo} alt="" className="h-7 w-7 rounded-md" />}
              <span className="text-sm font-medium">{p.provider_name}</span>
            </div>
          )
          return link ? (
            <a key={p.provider_id} href={link} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          ) : (
            <div key={p.provider_id}>{content}</div>
          )
        })}
      </div>
    </div>
  )
}

export default function ProviderList({ providersData }) {
  const { region, setRegion } = useApp()
  const entry = providersData?.results?.[region]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-muted">
          Streaming availability powered by JustWatch, via TMDB, for{' '}
          <strong className="text-white">{REGIONS.find((r) => r.code === region)?.label}</strong>.
        </p>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          aria-label="Select region for watch providers"
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-accent/50"
        >
          {REGIONS.map((r) => (
            <option key={r.code} value={r.code} className="bg-bg-secondary">
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {entry ? (
        <div className="space-y-5">
          <ProviderRow label="Stream" providers={entry.flatrate} link={entry.link} />
          <ProviderRow label="Rent" providers={entry.rent} link={entry.link} />
          <ProviderRow label="Buy" providers={entry.buy} link={entry.link} />
        </div>
      ) : (
        <p className="text-sm text-muted">No streaming availability found for this region.</p>
      )}
    </div>
  )
}
