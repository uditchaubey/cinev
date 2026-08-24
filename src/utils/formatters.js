export function formatYear(dateStr) {
  if (!dateStr) return '—'
  return dateStr.split('-')[0]
}

export function formatDate(dateStr) {
  if (!dateStr) return 'TBA'
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export function formatRuntime(minutes) {
  if (!minutes) return null
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  return `${h}h ${m}m`
}

export function formatRating(vote) {
  if (vote === undefined || vote === null) return '—'
  return vote.toFixed(1)
}

export function formatMoney(amount) {
  if (!amount) return null
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getTitle(item) {
  return item?.title || item?.name || 'Untitled'
}

export function getDate(item) {
  return item?.release_date || item?.first_air_date
}

export function getMediaType(item) {
  if (item?.media_type) return item.media_type
  return item?.title ? 'movie' : 'tv'
}

export function truncate(text, length = 160) {
  if (!text) return ''
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '…'
}
