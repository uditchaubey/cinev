import { AlertTriangle, SearchX, RotateCcw, KeyRound } from 'lucide-react'
import { motion } from 'framer-motion'

export function EmptyState({ title = 'No results found.', subtitle, onReset, resetLabel = 'Reset filters' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-20 px-6"
    >
      <div className="h-16 w-16 rounded-full glass flex items-center justify-center mb-5">
        <SearchX size={26} className="text-muted" />
      </div>
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      {subtitle && <p className="text-muted mt-2 max-w-sm">{subtitle}</p>}
      {onReset && (
        <button
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 text-sm font-medium transition-colors"
        >
          <RotateCcw size={14} />
          {resetLabel}
        </button>
      )}
    </motion.div>
  )
}

export function ErrorState({ error, onRetry }) {
  const isKeyError = error?.code === 'NO_API_KEY' || error?.status === 401

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center py-20 px-6"
    >
      <div className="h-16 w-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-5">
        {isKeyError ? (
          <KeyRound size={26} className="text-rose-400" />
        ) : (
          <AlertTriangle size={26} className="text-rose-400" />
        )}
      </div>
      <h3 className="font-display text-xl font-semibold">
        {isKeyError ? 'TMDB API key required' : 'Something went wrong while connecting to TMDB.'}
      </h3>
      <p className="text-muted mt-2 max-w-md">
        {isKeyError
          ? 'Add your TMDB API key to a .env file as VITE_TMDB_API_KEY, then restart the dev server. See the README for setup steps.'
          : error?.message || 'Please check your connection and try again.'}
      </p>
      {!isKeyError && onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent/90 px-5 py-2.5 text-sm font-semibold transition-colors shadow-glow"
        >
          <RotateCcw size={14} />
          Try Again
        </button>
      )}
    </motion.div>
  )
}
