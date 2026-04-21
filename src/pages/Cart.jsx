import CartList from '../components/cart/CartList'
import CartSummary from '../components/cart/CartSummary'
import EmptyCart from '../components/cart/EmptyCart'
import Container from '../components/ui/Container'
import PageTransition from '../components/ui/PageTransition'
import SectionTitle from '../components/ui/SectionTitle'
import {
  selectCartItems,
  selectCartTotalPrice,
  useCartStore,
} from '../store/useCartStore'

export default function Cart() {
  const cartItems = useCartStore(selectCartItems)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const subtotal = useCartStore(selectCartTotalPrice)

  return (
    <PageTransition>
      <Container>
        <SectionTitle
          eyebrow="Cart"
          title="A polished bag experience with clean controls."
          description="Cart items, summary, and empty state are split into focused components for easier maintenance."
        />

        {cartItems.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="mt-10 grid gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]">
            <CartList
              items={cartItems}
              onDecrease={({ id, quantity }) => updateQuantity(id, Math.max(1, quantity - 1))}
              onIncrease={({ id, quantity }) => updateQuantity(id, quantity + 1)}
              onRemove={({ id }) => removeFromCart(id)}
            />
            <CartSummary subtotal={subtotal} />
          </div>
        )}
      </Container>
    </PageTransition>
  )
}
