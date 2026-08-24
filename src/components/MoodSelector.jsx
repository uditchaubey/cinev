import { motion } from 'framer-motion'
import { Flame, Brain, Ghost, Heart, Smile, CloudRain, Telescope, Search, Trophy, Drama } from 'lucide-react'
import { MOODS } from '../utils/genres'

const MOOD_ICONS = {
  flame: Flame,
  brain: Brain,
  ghost: Ghost,
  heart: Heart,
  smile: Smile,
  'cloud-rain': CloudRain,
  telescope: Telescope,
  search: Search,
  trophy: Trophy,
  drama: Drama,
}

export default function MoodSelector({ selected, onSelect }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3" role="group" aria-label="Mood selector">
      {MOODS.map((mood, i) => {
        const isActive = selected === mood.key
        return (
          <motion.button
            key={mood.key}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelect(mood.key)}
            aria-pressed={isActive}
            className={`relative flex flex-col items-center justify-center gap-2 rounded-2xl py-6 px-3 border transition-colors overflow-hidden ${
              isActive
                ? 'border-accent bg-gradient-to-b from-accent/25 to-accent-cyan/10 shadow-glow'
                : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
            }`}
          >
            {(() => {
              const Icon = MOOD_ICONS[mood.icon] || Flame
              return <Icon size={28} strokeWidth={1.8} aria-hidden="true" className="text-accent-cyan" />
            })()}
            <span className="text-sm font-semibold">{mood.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
