import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const createCartItem = (product) => ({
  id: product.id,
  title: product.title,
  price: Number(product.price) || 0,
  image: product.image,
  category: product.category,
  quantity: product.quantity || 1,
})

const updateCartItemQuantity = (cartItems, productId, quantity) => {
  if (quantity <= 0) {
    return cartItems.filter((item) => item.id !== productId)
  }

  return cartItems.map((item) =>
    item.id === productId ? { ...item, quantity } : item,
  )
}

const calculateCartTotalPrice = (cartItems) =>
  cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

const calculateCartItemCount = (cartItems) =>
  cartItems.reduce((count, item) => count + item.quantity, 0)

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.cartItems.find((item) => item.id === product.id)

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            }
          }

          return { cartItems: [...state.cartItems, createCartItem(product)] }
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cartItems: updateCartItemQuantity(state.cartItems, productId, quantity),
        })),
      getTotalPrice: () => calculateCartTotalPrice(get().cartItems),
      getItemCount: () => calculateCartItemCount(get().cartItems),
      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'prand-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cartItems: state.cartItems }),
    },
  ),
)

export const selectCartItems = (state) => state.cartItems
export const selectCartTotalPrice = (state) =>
  calculateCartTotalPrice(state.cartItems)
export const selectCartItemCount = (state) =>
  calculateCartItemCount(state.cartItems)
