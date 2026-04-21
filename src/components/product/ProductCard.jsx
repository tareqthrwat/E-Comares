import { memo } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'
import Button from '../ui/Button'

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart)
  const productPrice = product.price.toFixed(2)
  const productRating = product.rating?.rate ?? 4.8
  const productDetailsPath = `/product/${product.id}`

  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-[0_20px_80px_-36px_rgba(24,24,27,0.35)] backdrop-blur-xl dark:border-zinc-700/70 dark:bg-zinc-900/78 dark:shadow-[0_20px_80px_-36px_rgba(0,0,0,0.6)]"
    >
      <Link to={productDetailsPath} className="block">
        <div className="overflow-hidden rounded-[1.5rem] bg-[#f4efe5] dark:bg-zinc-800">
          <img
            src={product.image}
            alt={product.title}
            className="h-72 w-full object-contain p-8 transition duration-500 hover:scale-105"
          />
        </div>
      </Link>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-300">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-sm text-zinc-500 dark:text-zinc-400">
            <Star size={14} className="fill-current text-amber-400" />
            {productRating}
          </div>
        </div>

        <Link to={productDetailsPath} className="block">
          <h3 className="line-clamp-2 text-lg font-semibold text-zinc-950 dark:text-white">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-zinc-950 dark:text-white">
              ${productPrice}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Free express delivery
            </p>
          </div>
          <Button onClick={() => addToCart(product)} className="px-4 py-2.5">
            <ShoppingBag size={16} />
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

//  memo(ProductCard)
