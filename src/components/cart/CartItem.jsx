import { memo } from 'react'
import { Minus, Plus, Trash2 } from 'lucide-react'

function CartItem({ item, onDecrease, onIncrease, onRemove }) {
  const itemTotalPrice = (item.price * item.quantity).toFixed(2)
  const unitPrice = item.price.toFixed(2)

  return (
    <article className="glass-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="flex h-28 w-28 items-center justify-center rounded-[1.5rem] bg-[#f4efe5] p-4 dark:bg-zinc-800">
          <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400 dark:text-zinc-500">
            {item.category}
          </p>
          <h2 className="max-w-md text-lg font-semibold text-zinc-950 dark:text-white">
            {item.title}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">${unitPrice}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:items-end">
        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-2 py-2 dark:border-zinc-700 dark:bg-zinc-900">
          <button
            onClick={onDecrease}
            className="rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <Minus size={16} />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-zinc-950 dark:text-white">
            {item.quantity}
          </span>
          <button
            onClick={onIncrease}
            className="rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-base font-semibold text-zinc-950 dark:text-white">
            ${itemTotalPrice}
          </p>
          <button
            onClick={onRemove}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-500 transition hover:text-rose-600"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

export default memo(CartItem)
