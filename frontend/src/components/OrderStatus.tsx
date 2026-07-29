import { CheckCircle2, Clock3, ChefHat, PackageCheck } from 'lucide-react'
import { useEffect, useState } from 'react'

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
      console.error('Failed to fetch order status:', error)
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
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-lg">
      <p className="text-sm font-bold text-emerald-500">
        CampusBite Order
      </p>

      <h2 className="mt-1 text-2xl font-black text-slate-950">
        Track your order
      </h2>

      <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Pickup Code
        </p>

        <p className="mt-2 text-3xl font-black text-emerald-400">
          {pickupCode}
        </p>

        <p className="mt-3 text-sm text-slate-400">
          Amount: ₹{totalAmount}
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-emerald-500" size={22} />
          <span className="font-bold text-slate-800">
            Order placed
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Clock3 className="text-amber-500" size={22} />
          <span className="font-bold text-slate-800">
            Status: {currentStatus}
          </span>
        </div>

        <div className="flex items-center gap-3 text-slate-400">
          <ChefHat size={22} />
          <span className="font-semibold">
            Preparing
          </span>
        </div>

        <div className="flex items-center gap-3 text-slate-400">
          <PackageCheck size={22} />
          <span className="font-semibold">
            Ready for pickup
          </span>
        </div>
      </div>
    </div>
  )
}

export default OrderStatus