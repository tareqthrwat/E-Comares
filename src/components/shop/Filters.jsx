import { memo } from 'react'
import SectionTitle from '../ui/SectionTitle'

const priceOptions = [
  { label: 'All prices', value: 'all' },
  { label: 'Under $50', value: 'under-50' },
  { label: '$50 to $100', value: '50-100' },
  { label: 'Over $100', value: '100-plus' },
]

function Filters({
  categories,
  selectedCategory,
  selectedPrice,
  onCategoryChange,
  onPriceChange,
}) {
  const getChipClassName = (isActive) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-zinc-950 text-white'
        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-950 hover:text-white'
    }`

  const getRowClassName = (isActive) =>
    `flex w-full items-center justify-between rounded-[1.25rem] px-4 py-3 text-left text-sm transition ${
      isActive
        ? 'bg-zinc-950 text-white'
        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-950 hover:text-white'
    }`

  return (
    <aside className="glass-panel h-fit space-y-8 p-6">
      <SectionTitle
        eyebrow="Filters"
        title="Refine your edit"
        description="Category and price filters live separately from product presentation for easier scaling."
      />

      <div className="space-y-4">
        <p className="text-sm font-semibold text-zinc-950">Category</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={getChipClassName(selectedCategory === 'all')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={getChipClassName(selectedCategory === category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-zinc-950">Price</p>
        <div className="space-y-2">
          {priceOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onPriceChange(option.value)}
              className={getRowClassName(selectedPrice === option.value)}
            >
              <span>{option.label}</span>
              <span className="text-xs uppercase tracking-[0.22em]">Edit</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default memo(Filters)
