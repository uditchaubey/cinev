import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, autoFocus, placeholder = 'Search movies, TV shows, actors...' }) {
  return (
    <div className="relative">
      <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
      <input
        autoFocus={autoFocus}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
        className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-11 py-4 text-base placeholder:text-muted focus:bg-white/10 focus:border-accent/50 outline-none transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white"
        >
          <X size={18} />
        </button>
      )}
    </div>
  )
}
