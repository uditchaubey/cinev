import { Star } from 'lucide-react'
import { formatRating } from '../utils/formatters'

export default function Rating({ value, size = 'sm', voteCount }) {
  const num = Number(value) || 0
  const color =
    num >= 7 ? 'text-emerald-400' : num >= 5 ? 'text-amber-400' : 'text-rose-400'
  const sizes = {
    sm: 'text-xs gap-1',
    md: 'text-sm gap-1.5',
    lg: 'text-base gap-2',
  }
  const iconSize = { sm: 12, md: 14, lg: 18 }

  return (
    <span className={`inline-flex items-center font-medium ${sizes[size]} ${color}`}>
      <Star size={iconSize[size]} fill="currentColor" strokeWidth={0} />
      {formatRating(num)}
      {voteCount ? <span className="text-muted font-normal">({voteCount.toLocaleString()})</span> : null}
    </span>
  )
}
