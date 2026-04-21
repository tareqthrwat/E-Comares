import { memo } from 'react'
import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

function EmptyCart() {
  return (
    <div className="glass-panel mt-10 flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="rounded-full bg-zinc-950 p-4 text-white dark:bg-zinc-100 dark:text-zinc-950">
        <ShoppingBag size={22} />
      </div>
      <h2 className="mt-6 font-serif text-4xl font-semibold text-zinc-950 dark:text-white">
        Your cart is empty.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-zinc-500 dark:text-zinc-400">
        Start with the shop page and add a few premium pieces to see the full cart experience.
      </p>
      <Link to="/shop" className="mt-8">
        <Button>Discover products</Button>
      </Link>
    </div>
  )
}

export default memo(EmptyCart)
