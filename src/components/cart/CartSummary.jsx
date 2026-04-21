import { memo } from 'react'
import Button from '../ui/Button'

function CartSummary({ subtotal }) {
  const shipping = subtotal > 0 ? 24 : 0
  const total = subtotal + shipping

  return (
    <aside className="glass-panel h-fit space-y-5 p-6">
      <h2 className="font-serif text-3xl font-semibold text-zinc-950 dark:text-white">
        Order summary
      </h2>
      <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-semibold text-zinc-950 dark:text-white">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span className="font-semibold text-zinc-950 dark:text-white">
            ${shipping.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-dashed border-zinc-200 pt-3 dark:border-zinc-700">
          <span>Total</span>
          <span className="text-lg font-semibold text-zinc-950 dark:text-white">
            ${total.toFixed(2)}
          </span>
        </div>
      </div>
      <Button className="w-full justify-center">Proceed to checkout</Button>
      <p className="text-xs leading-6 text-zinc-500 dark:text-zinc-400">
        This demo stops at the cart stage, but the structure is ready for checkout integration.
      </p>
    </aside>
  )
}

export default memo(CartSummary)
