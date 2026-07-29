import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { CartItem } from '../types/product'

type CheckoutModalProps = {
  isOpen: boolean
  cartItems: CartItem[]
  onClose: () => void
  onOrderComplete: (order: {
    pickupCode: string
    totalAmount: number
    status: string
  }) => void
}

function CheckoutModal({
  isOpen,
  cartItems,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [createdOrder, setCreatedOrder] = useState<{
    pickupCode: string
    totalAmount: number
  } | null>(null)

  if (!isOpen) return null

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handlePayment = async () => {
    try {
      setIsSubmitting(true)

      const response = await fetch(
        'http://localhost:5000/api/orders',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            items: cartItems.map((item) => ({
              productId: item._id,
              quantity: item.quantity,
            })),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to create order'
        )
      }

      setCreatedOrder({
        pickupCode: data.order.pickupCode,
        totalAmount: data.order.totalAmount,
      })
    } catch (error) {
      console.error('Order failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Order success screen
  if (createdOrder) {
    return (
      <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-[2rem] bg-white p-8 text-center shadow-2xl">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
            <CheckCircle2
              size={40}
              className="text-emerald-500"
            />
          </div>

          <h2 className="mt-6 text-3xl font-black text-slate-950">
            Order Confirmed!
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Your order has been successfully placed.
          </p>

          <div className="mt-6 rounded-2xl bg-slate-950 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Pickup Code
            </p>

            <p className="mt-2 text-3xl font-black text-emerald-400">
              {createdOrder.pickupCode}
            </p>

            <p className="mt-4 text-sm text-slate-400">
              Amount: ₹{createdOrder.totalAmount}
            </p>
          </div>

          <p className="mt-5 text-sm leading-6 text-slate-500">
            Show this pickup code at the canteen counter to
            collect your order.
          </p>

          <button
            type="button"
            onClick={() =>
  onOrderComplete({
    pickupCode: createdOrder.pickupCode,
    totalAmount: createdOrder.totalAmount,
    status: 'Pending',
  })
}
            className="mt-6 w-full rounded-2xl bg-emerald-500 px-5 py-4 font-black text-white transition hover:bg-emerald-600"
          >
            Done
          </button>

        </div>
      </div>
    )
  }

  // Normal checkout screen
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">

      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 sm:px-8">
          <div>
            <p className="text-sm font-bold text-emerald-500">
              CampusBite Checkout
            </p>

            <h2 className="mt-1 text-2xl font-black text-slate-950">
              Confirm your order
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Close checkout"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_0.8fr]">

          {/* LEFT SIDE */}
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2
                size={20}
                className="text-emerald-500"
              />

              <h3 className="font-black text-slate-950">
                Order summary
              </h3>
            </div>

            <div className="mt-5 space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-3xl">
                    {item.emoji}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-950">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-black text-slate-950">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Pickup information */}
            <div className="mt-6 rounded-2xl bg-emerald-50 p-5">
              <div className="flex gap-3">
                <Clock3
                  className="mt-0.5 text-emerald-600"
                  size={20}
                />

                <div>
                  <p className="font-bold text-emerald-950">
                    Canteen pickup
                  </p>

                  <p className="mt-1 text-sm leading-6 text-emerald-800/70">
                    You'll receive a pickup code after your
                    order is successfully placed. Show it at
                    the canteen counter to collect your order.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white">
              <p className="text-sm font-semibold text-slate-400">
                Payment summary
              </p>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-slate-400">
                  Subtotal
                </span>

                <span className="font-bold">
                  ₹{subtotal}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-sm">
                <span className="text-slate-400">
                  Platform fee
                </span>

                <span className="font-bold text-emerald-400">
                  ₹0
                </span>
              </div>

              <div className="my-5 border-t border-white/10" />

              <div className="flex items-end justify-between">
                <span className="font-semibold">
                  Total
                </span>

                <span className="text-3xl font-black">
                  ₹{subtotal}
                </span>
              </div>

              <button
                type="button"
                onClick={handlePayment}
                disabled={isSubmitting}
                className="mt-6 w-full rounded-2xl bg-emerald-500 px-5 py-4 font-black text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? 'Creating Order...'
                  : `Pay ₹${subtotal}`}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck size={14} />
                Secure checkout
              </div>
            </div>

            {/* Pickup explanation */}
            <div className="mt-4 rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <QrCode size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-950">
                    Quick pickup
                  </p>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Use your pickup code at the canteen counter.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-slate-950"
            >
              <ArrowLeft size={16} />
              Back to cart
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default CheckoutModal