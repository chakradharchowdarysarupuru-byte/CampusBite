import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import MenuSection from './components/MenuSection'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'
import OrderStatus from './components/OrderStatus'
import type { CartItem, Product } from './types/product'

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [latestOrder, setLatestOrder] = useState<{
  pickupCode: string
  totalAmount: number
  status: string
} | null>(null)
  const [menuRefreshKey, setMenuRefreshKey] = useState(0)

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item._id === product._id
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ]
    })
  }

  const increaseQuantity = (_id: string) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item._id === _id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decreaseQuantity = (_id: string) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item._id === _id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (_id: string) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item._id !== _id)
    )
  }

  const openCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  // Used when user goes back without placing order
  const backToCart = () => {
    setIsCheckoutOpen(false)
    setIsCartOpen(true)
  }

  // Used after order is successfully completed
  const completeOrder = (order: {
  pickupCode: string
  totalAmount: number
  status: string
}) => {
  setLatestOrder(order)

  setCartItems([])
  setIsCheckoutOpen(false)
  setIsCartOpen(false)

  setMenuRefreshKey((current) => current + 1)
}

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
  <HeroSection />

  {latestOrder && (
    <section className="bg-slate-50 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <OrderStatus
          pickupCode={latestOrder.pickupCode}
          totalAmount={latestOrder.totalAmount}
          status={latestOrder.status}
        />
      </div>
    </section>
  )}

  <MenuSection
    key={menuRefreshKey}
    onAddToCart={addToCart}
  />
</main>

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onCheckout={openCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        onClose={backToCart}
        onOrderComplete={completeOrder}
      />
    </div>
  )
}

export default App