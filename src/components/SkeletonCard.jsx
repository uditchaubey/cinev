export function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[150px] sm:w-[170px] md:w-[190px]">
      <div className="skeleton aspect-[2/3] rounded-xl" />
      <div className="skeleton h-3 w-4/5 rounded mt-3" />
      <div className="skeleton h-3 w-2/5 rounded mt-2" />
    </div>
  )
}

export function SkeletonRow({ count = 6 }) {
  return (
    <div className="flex gap-4 overflow-hidden px-4 sm:px-6 lg:px-10">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}

export function SkeletonHero() {
  return (
    <div className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
      <div className="skeleton absolute inset-0" />
      <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full max-w-2xl space-y-4">
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-10 w-3/4 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
      </div>
    </div>
  )
}

export function SkeletonCast({ count = 8 }) {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex-shrink-0 w-24">
          <div className="skeleton h-24 w-24 rounded-full" />
          <div className="skeleton h-2.5 w-full rounded mt-3" />
          <div className="skeleton h-2.5 w-3/4 rounded mt-2" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonText({ lines = 3 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton h-3 rounded" style={{ width: `${90 - i * 12}%` }} />
      ))}
    </div>
  )
}
