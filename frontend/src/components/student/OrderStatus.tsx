import {
  CheckCircle2,
  ChefHat,
  PackageCheck,
  ShoppingBag,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import QRCode from 'react-qr-code'

type OrderStatusProps = {
  pickupCode: string
  totalAmount: number
  status: string
}

function OrderStatus({
  pickupCode,
  totalAmount,
  status,
}: OrderStatusProps) {
  const [currentStatus, setCurrentStatus] = useState(status)

  useEffect(() => {
    const fetchOrderStatus = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/orders/${pickupCode}`
        )

        const data = await response.json()

        if (response.ok && data.success) {
          setCurrentStatus(data.order.status)
        }
      } catch (error) {
        console.error(
          'Failed to fetch order status:',
          error
        )
      }
    }

    fetchOrderStatus()

    const interval = setInterval(() => {
      fetchOrderStatus()
    }, 5000)

    return () => {
      clearInterval(interval)
    }
  }, [pickupCode])

  const statusSteps = [
    'Pending',
    'Preparing',
    'Ready for Pickup',
    'Completed',
  ]

  const currentStep = statusSteps.indexOf(currentStatus)

  const steps = [
    {
      label: 'Order placed',
      description: 'Your order has been received.',
      icon: ShoppingBag,
    },
    {
      label: 'Preparing',
      description: 'The canteen is preparing your food.',
      icon: ChefHat,
    },
    {
      label: 'Ready for pickup',
      description: 'Your order is ready at the counter.',
      icon: PackageCheck,
    },
    {
      label: 'Completed',
      description: 'Your order has been collected.',
      icon: CheckCircle2,
    },
  ]

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
      <div className="rounded-[28px] bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 p-8 text-white shadow-xl">

  <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-100">
    CampusBite
  </p>

  <h2 className="mt-3 text-4xl font-black">
    Live Order Tracking
  </h2>

  <p className="mt-3 max-w-lg text-emerald-100">
    Track your food in real time and collect it using your pickup QR code.
  </p>

</div>

      {/* Pickup information */}
      <div className="mt-7 rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-7 text-white shadow-2xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Pickup Code
            </p>

            <p className="mt-3 text-5xl font-black tracking-widest text-emerald-400">
              {pickupCode}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold text-slate-400">
              Order Total
            </p>

            <p className="mt-1 text-xl font-black">
              ₹{totalAmount}
            </p>
          </div>
        </div>
      </div>

      {/* Current status */}
      <div className="mt-7 rounded-[28px] border border-emerald-200 bg-gradient-to-r from-emerald-50 to-cyan-50 p-6 shadow-md">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
          Current Status
        </p>

        <p className="mt-1 text-lg font-black text-emerald-950">
          {currentStatus}
        </p>
      </div>

      {/* Progress tracker */}
      <div className="mt-10 rounded-[30px] bg-white p-6 shadow-lg">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isCompleted = index <= currentStep
          const isCurrent = index === currentStep

          return (
            <div
              key={step.label}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div
                  className={`absolute left-[19px] top-10 h-[calc(100%-2rem)] w-0.5 ${
                    index < currentStep
                      ? 'bg-emerald-500'
                      : 'bg-slate-200'
                  }`}
                />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  isCompleted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Icon size={19} />
              </div>

              {/* Text */}
              <div className="pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`font-black ${
                      isCompleted
                        ? 'text-slate-950'
                        : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </p>

                  {isCurrent && (
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-emerald-700">
                      Current
                    </span>
                  )}
                </div>

                <p
                  className={`mt-1 text-sm ${
                    isCompleted
                      ? 'text-slate-500'
                      : 'text-slate-400'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {currentStatus === 'Ready for Pickup' && (
  <div className="mt-8 rounded-[32px] bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 text-center text-white shadow-2xl">
    <p className="text-xl font-black text-emerald-950">
      Your food is ready! 🎉
    </p>

    <p className="mt-2 text-sm text-emerald-700">
      Show this QR code at the canteen counter to collect
      your order.
    </p>

    <div className="mx-auto mt-7 w-fit rounded-[24px] bg-white p-6 shadow-2xl">
      <QRCode
        value={pickupCode}
        size={180}
      />
    </div>

    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-600">
      Pickup Code
    </p>

    <p className="mt-1 text-xl font-black text-emerald-950">
      {pickupCode}
    </p>
  </div>
)}

      {currentStatus === 'Completed' && (
        <div className="mt-8 rounded-[30px] bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 p-7 text-center text-white shadow-2xl">
          <p className="font-black">
            Order completed ✓
          </p>

          <p className="mt-1 text-sm text-slate-400">
            Your order has been successfully collected.
          </p>
        </div>
      )}
    </div>
  )
}

export default OrderStatus