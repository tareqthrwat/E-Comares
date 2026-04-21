import { memo } from 'react'
import ProductCard from './ProductCard'

function ProductGrid({ products, className = 'xl:grid-cols-4' }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-2 ${className}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default memo(ProductGrid)
