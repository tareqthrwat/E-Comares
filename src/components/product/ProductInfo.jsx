import { memo } from 'react'
import { Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import Button from '../ui/Button'

function ProductInfo({
  product,
  quantity,
  onDecrease,
  onIncrease,
  onAddToCart,
}) {
  return (
    <div className="glass-panel space-y-6 p-6 sm:p-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
          {product.category}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-zinc-950 dark:text-white sm:text-5xl">
          {product.title}
        </h1>
        <p className="mt-4 text-3xl font-semibold text-zinc-950 dark:text-white">
          ${product.price.toFixed(2)}
        </p>
      </div>

      <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300">
        {product.description}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[1.5rem] bg-zinc-100 p-4 dark:bg-zinc-800">
          <Truck size={18} className="text-zinc-950 dark:text-white" />
          <p className="mt-3 text-sm font-semibold text-zinc-950 dark:text-white">
            Express delivery
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Ships within 24 hours in premium packaging.
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-zinc-100 p-4 dark:bg-zinc-800">
          <ShieldCheck size={18} className="text-zinc-950 dark:text-white" />
          <p className="mt-3 text-sm font-semibold text-zinc-950 dark:text-white">
            Easy returns
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Complimentary returns within 14 days.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-2 py-2 dark:border-zinc-700 dark:bg-zinc-900">
          <button
            onClick={onDecrease}
            className="rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <Minus size={16} />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-zinc-950 dark:text-white">
            {quantity}
          </span>
          <button
            onClick={onIncrease}
            className="rounded-full p-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <Plus size={16} />
          </button>
        </div>

        <Button onClick={onAddToCart} className="flex-1">
          Add to cart
        </Button>
      </div>
    </div>
  )
}

export default memo(ProductInfo)
