import { memo } from 'react'

const sortOptions = [
  { label: 'Most popular', value: 'popular' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
]

function SortBar({ sortBy, onSortChange, count }) {
  return (
    <div className="glass-panel flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-zinc-500">Showing {count} products</p>
      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        className="rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default memo(SortBar)
