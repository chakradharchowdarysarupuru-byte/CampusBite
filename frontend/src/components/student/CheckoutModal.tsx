import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { CartItem } from '../../types/product'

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

  // Order Success Screen
if (createdOrder) {
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/70 p-6 backdrop-blur-lg">

      <div className="w-full max-w-lg overflow-hidden rounded-[36px] bg-white shadow-2xl">

        {/* Success Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-8 py-10 text-center text-white">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/20">

            <CheckCircle2
              size={52}
              className="text-white"
            />

          </div>

          <h2 className="mt-6 text-4xl font-black">
            Order Confirmed!
          </h2>

          <p className="mt-3 text-emerald-100">
            Your delicious meal is now being prepared.
          </p>

        </div>

        {/* Body */}
        <div className="p-8">

          <div className="rounded-3xl border-2 border-dashed border-emerald-300 bg-emerald-50 p-6 text-center">

            <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-700">
              Pickup Code
            </p>

            <p className="mt-3 text-5xl font-black tracking-widest text-emerald-600">
              {createdOrder.pickupCode}
            </p>

          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div className="rounded-2xl bg-slate-100 p-5 text-center">

              <Clock3
                size={26}
                className="mx-auto text-amber-500"
              />

              <p className="mt-3 text-xs text-slate-500">
                Estimated Time
              </p>

              <p className="mt-1 text-xl font-black">
                8–10 min
              </p>

            </div>

            <div className="rounded-2xl bg-slate-100 p-5 text-center">

              <QrCode
                size={26}
                className="mx-auto text-emerald-500"
              />

              <p className="mt-3 text-xs text-slate-500">
                Amount Paid
              </p>

              <p className="mt-1 text-xl font-black">
                ₹{createdOrder.totalAmount}
              </p>

            </div>

          </div>

          <div className="mt-6 rounded-2xl bg-emerald-50 p-5">

            <p className="font-bold text-emerald-900">
              Pickup Instructions
            </p>

            <p className="mt-2 text-sm leading-6 text-emerald-700">
              Visit the canteen counter and show your pickup code to collect your order.
            </p>

          </div>

          <button
            type="button"
            onClick={() =>
              onOrderComplete({
                pickupCode: createdOrder.pickupCode,
                totalAmount: createdOrder.totalAmount,
                status: "Pending",
              })
            }
            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-lg font-black text-white shadow-xl transition duration-300 hover:scale-[1.02]"
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  );
}

  // Normal checkout screen
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">

      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">

        {/* Premium Header */}
<div className="rounded-t-[2rem] bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-8 py-7 text-white shadow-xl">

  <div className="flex items-center justify-between">

    <div>

      <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-100">
        CampusBite
      </p>

      <h2 className="mt-2 text-3xl font-black">
        Secure Checkout
      </h2>

      <p className="mt-2 text-sm text-emerald-100">
        Review your order before placing it.
      </p>

    </div>

    <button
      type="button"
      onClick={onClose}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white transition duration-300 hover:rotate-90 hover:bg-white/30"
      aria-label="Close checkout"
    >
      <X size={22} />
    </button>

  </div>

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
    className="group rounded-[28px] border border-slate-200 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <div className="flex items-center gap-4">

      {/* Food Emoji */}
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-100 via-amber-50 to-emerald-100 text-5xl transition duration-300 group-hover:scale-110">
        {item.emoji}
      </div>

      {/* Details */}
      <div className="flex-1">

        <h3 className="text-lg font-black text-slate-900">
          {item.name}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Quantity × {item.quantity}
        </p>

        <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
          Freshly Prepared
        </div>

      </div>

      {/* Price */}
      <div className="text-right">

        <p className="text-sm text-slate-400">
          Total
        </p>

        <p className="mt-1 text-2xl font-black text-emerald-600">
          ₹{item.price * item.quantity}
        </p>

      </div>

    </div>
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
            <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-7 text-white shadow-2xl">

  <div className="flex items-center justify-between">

    <div>

      <p className="text-sm font-semibold text-slate-400">
        Payment Summary
      </p>

      <h3 className="mt-2 text-2xl font-black">
        Secure Checkout
      </h3>

    </div>

    <ShieldCheck
      size={34}
      className="text-emerald-400"
    />

  </div>

  <div className="mt-8 space-y-4">

    <div className="flex justify-between">
      <span className="text-slate-400">
        Subtotal
      </span>

      <span className="font-bold">
        ₹{subtotal}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-slate-400">
        Delivery
      </span>

      <span className="font-bold text-emerald-400">
        FREE
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-slate-400">
        Platform Fee
      </span>

      <span className="font-bold text-emerald-400">
        ₹0
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-slate-400">
        Estimated Time
      </span>

      <span className="font-bold text-amber-400">
        8–10 mins
      </span>
    </div>

  </div>

  <div className="my-6 border-t border-white/10"></div>

  <div className="flex items-end justify-between">

    <span className="text-lg font-bold">
      Total Amount
    </span>

    <span className="text-4xl font-black text-emerald-400">
      ₹{subtotal}
    </span>

  </div>

  <button
    type="button"
    onClick={handlePayment}
    disabled={isSubmitting}
    className="mt-7 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-lg font-black text-white shadow-xl transition duration-300 hover:scale-[1.02] hover:from-emerald-400 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
  >
    {isSubmitting
      ? "Creating Order..."
      : `Pay ₹${subtotal}`}
  </button>

  <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-400">

    <ShieldCheck size={16} />

    100% Secure Payment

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