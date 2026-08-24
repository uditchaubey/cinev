import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function GenreSelector({ genres = [], selected = [], onToggle }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Genre filter">
      {genres.map((g) => {
        const isSelected = selected.includes(g.id)
        return (
          <motion.button
            key={g.id}
            type="button"
            whileTap={{ scale: 0.95 }}
            aria-pressed={isSelected}
            onClick={() => onToggle(g.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              isSelected
                ? 'bg-accent/20 border-accent text-accent-cyan'
                : 'bg-white/5 border-white/10 text-muted hover:text-white hover:border-white/20'
            }`}
          >
            {isSelected && <Check size={13} />}
            {g.name}
          </motion.button>
        )
      })}
    </div>
  )
}
