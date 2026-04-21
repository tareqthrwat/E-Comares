export default function ProductSkeletonGrid({ count = 4, columns = 'xl:grid-cols-4' }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 ${columns}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 p-4">
          <div className="h-64 animate-pulse rounded-[1.5rem] bg-zinc-200/80" />
          <div className="mt-4 h-4 w-20 animate-pulse rounded-full bg-zinc-200/80" />
          <div className="mt-3 h-6 w-3/4 animate-pulse rounded-full bg-zinc-200/80" />
          <div className="mt-4 h-5 w-24 animate-pulse rounded-full bg-zinc-200/80" />
        </div>
      ))}
    </div>
  )
}
