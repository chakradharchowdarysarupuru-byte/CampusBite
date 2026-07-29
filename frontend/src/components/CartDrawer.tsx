import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import type { CartItem } from '../types/product'

type CartDrawerProps = {
  isOpen: boolean
  cartItems: CartItem[]
  onClose: () => void
  onIncrease: (_id: string) => void
  onDecrease: (_id: string) => void
  onRemove: (_id: string) => void
  onCheckout: () => void
}

function CartDrawer({
  isOpen,
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <>
      {/* Dark background */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-slate-950/40 backdrop-blur-sm transition-opacity ${
          isOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0'
        }`}
      />

      {/* Cart panel */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-sm font-semibold text-emerald-500">
              CampusBite
            </p>

            <h2 className="text-2xl font-black text-slate-950">
              Your Cart
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                <ShoppingBag size={32} />
              </div>

              <h3 className="mt-5 text-xl font-black text-slate-950">
                Your cart is empty
              </h3>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Add something tasty from the canteen menu to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-4xl">
                      {item.emoji}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="font-bold text-slate-950">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-sm font-bold text-emerald-600">
                            ₹{item.price}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item._id)}
                          className="text-slate-400 transition hover:text-red-500"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-slate-200">
                          <button
                            type="button"
                            onClick={() => onDecrease(item._id)}
                            className="flex h-9 w-9 items-center justify-center text-slate-600"
                          >
                            <Minus size={15} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-bold text-slate-950">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => onIncrease(item._id)}
                            className="flex h-9 w-9 items-center justify-center text-slate-600"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <p className="font-black text-slate-950">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">
                Total
              </span>

              <span className="text-2xl font-black text-slate-950">
                ₹{total}
              </span>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-5 w-full rounded-2xl bg-slate-950 px-5 py-4 font-bold text-white transition hover:bg-emerald-500"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

export default CartDrawer