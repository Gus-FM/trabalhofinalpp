export function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-square skeleton rounded-none" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-3 w-16 rounded-full" />
        <div className="skeleton h-4 w-full rounded-full" />
        <div className="skeleton h-4 w-3/4 rounded-full" />
        <div className="skeleton h-6 w-1/2 rounded-full mt-2" />
        <div className="skeleton h-3 w-2/3 rounded-full" />
      </div>
    </div>
  )
}

export function SkeletonOfferRow() {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-gray-800">
      <div className="flex items-center gap-3">
        <div className="skeleton w-10 h-10 rounded-xl" />
        <div className="space-y-2">
          <div className="skeleton h-3 w-24 rounded-full" />
          <div className="skeleton h-3 w-32 rounded-full" />
        </div>
      </div>
      <div className="skeleton h-9 w-20 rounded-xl" />
    </div>
  )
}

export function SkeletonText({ className = '' }) {
  return <div className={`skeleton rounded-full ${className}`} />
}
