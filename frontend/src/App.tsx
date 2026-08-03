import { useState } from 'react'

import Navbar from './components/student/Navbar'
import HeroSection from './components/student/HeroSection'
import SearchSection from './components/student/home/SearchSection'
import CategorySection from './components/student/home/CategorySection'
import FeaturedSection from './components/student/home/FeaturedSection'
import PopularSection from './components/student/home/PopularSection'
import MenuSection from './components/student/MenuSection'
import CartDrawer from './components/student/CartDrawer'
import CheckoutModal from './components/student/CheckoutModal'
import OrderStatus from './components/student/OrderStatus'
import CanteenDashboard from './components/canteen/CanteenDashboard'
import AdminDashboard from './components/admin/AdminDashboard'


import type { CartItem, Product } from './types/product'

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const [view, setView] = useState<'student' | 'canteen' | 'admin'>(
  'student'
)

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
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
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
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    )
  }

  const decreaseQuantity = (_id: string) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item._id === _id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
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

  // Used when user goes back without placing the order
  const backToCart = () => {
    setIsCheckoutOpen(false)
    setIsCartOpen(true)
  }

  // Used after an order is successfully placed
  const completeOrder = (order: {
    pickupCode: string
    totalAmount: number
    status: string
  }) => {
    setLatestOrder(order)

    setCartItems([])
    setIsCheckoutOpen(false)
    setIsCartOpen(false)

    // Refresh products so updated stock appears
    setMenuRefreshKey((current) => current + 1)
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Canteen side
  if (view === 'canteen') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setView('student')}
          className="fixed right-5 top-5 z-50 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-500"
        >
          ← Student View
        </button>

        <CanteenDashboard />
      </div>
    )
  }

  // Admin side
if (view === 'admin') {
  return (
    <div>
      <button
        type="button"
        onClick={() => setView('student')}
        className="fixed right-5 top-5 z-50 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-500"
      >
        ← Student View
      </button>

      <AdminDashboard />
    </div>
  )
}

  <button
  type="button"
  onClick={() => setView('admin')}
  className="fixed bottom-20 right-5 z-50 rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-red-700"
>
  Admin Dashboard
</button>

  // Student side
  return (
  <div className="min-h-screen bg-slate-50">
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
  <button
    type="button"
    onClick={() => setView('admin')}
    className="rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-red-700"
  >
    Admin Dashboard
  </button>

  <button
    type="button"
    onClick={() => setView('canteen')}
    className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-xl transition hover:bg-emerald-500"
  >
    Canteen Dashboard
  </button>
</div>

    <Navbar
      cartCount={cartCount}
      onCartClick={() => setIsCartOpen(true)}
    />

    <main>

  <HeroSection />

  <section className="mx-auto max-w-7xl px-6 py-12">

    <SearchSection />

    <CategorySection />

    <FeaturedSection />

    <PopularSection />

  </section>

  {latestOrder && (
    <section className="bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <OrderStatus
          pickupCode={latestOrder.pickupCode}
          totalAmount={latestOrder.totalAmount}
          status={latestOrder.status}
        />
      </div>
    </section>
  )}

  <section className="mx-auto max-w-7xl px-6 pb-16">
    <MenuSection
      key={menuRefreshKey}
      onAddToCart={addToCart}
    />
  </section>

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