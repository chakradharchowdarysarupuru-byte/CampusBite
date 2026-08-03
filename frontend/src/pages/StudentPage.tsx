import Navbar from '../components/student/Navbar'
import HeroSection from '../components/student/HeroSection'
import MenuSection from '../components/student/MenuSection'
import CartDrawer from '../components/student/CartDrawer'
import CheckoutModal from '../components/student/CheckoutModal'
import OrderStatus from '../components/student/OrderStatus'

import type { CartItem, Product } from '../types/product'

type StudentPageProps = {
  cartItems: CartItem[]
  isCartOpen: boolean
  isCheckoutOpen: boolean
  latestOrder: {
    pickupCode: string
    totalAmount: number
    status: string
  } | null
  menuRefreshKey: number
  cartCount: number

  addToCart: (product: Product) => void
  increaseQuantity: (_id: string) => void
  decreaseQuantity: (_id: string) => void
  removeFromCart: (_id: string) => void

  openCheckout: () => void
  backToCart: () => void
  completeOrder: (order: {
    pickupCode: string
    totalAmount: number
    status: string
  }) => void

  setIsCartOpen: (value: boolean) => void
}

function StudentPage({
  cartItems,
  isCartOpen,
  isCheckoutOpen,
  latestOrder,
  menuRefreshKey,
  cartCount,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  openCheckout,
  backToCart,
  completeOrder,
  setIsCartOpen,
}: StudentPageProps) {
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

export default StudentPage