import { useParams } from 'react-router-dom'
import ProductImages from '../components/product/ProductImages'
import ProductInfo from '../components/product/ProductInfo'
import RelatedProducts from '../components/product/RelatedProducts'
import Loader from '../components/ui/Loader'
import Container from '../components/ui/Container'
import PageTransition from '../components/ui/PageTransition'
import StatusMessage from '../components/ui/StatusMessage'
import useProductDetails from '../hooks/useProductDetails'
import { selectCartItems, useCartStore } from '../store/useCartStore'

export default function ProductDetails() {
  const { productId } = useParams()
  const cartItems = useCartStore(selectCartItems)
  const addToCart = useCartStore((state) => state.addToCart)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const { product, relatedProducts, loading, error } = useProductDetails(productId)

  const cartItem = cartItems.find((item) => String(item.id) === String(productId))
  const quantity = cartItem?.quantity ?? 1

  if (loading) {
    return <Loader label="Loading product details" />
  }

  if (error || !product) {
    return <StatusMessage>{error || 'Product not found.'}</StatusMessage>
  }

  return (
    <PageTransition>
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <ProductImages product={product} />
          <ProductInfo
            product={product}
            quantity={quantity}
            onDecrease={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
            onIncrease={() => updateQuantity(product.id, quantity + 1)}
            onAddToCart={() => addToCart(product)}
          />
        </div>
      </Container>
      <RelatedProducts products={relatedProducts} />
    </PageTransition>
  )
}
