import { useEffect, useState } from 'react'
import QRScanner from './QRScanner'
import StatsCards from './StatsCards'
import StatusFilters from './StatusFilters'
import KitchenBoard from './KitchenBoard'
import KitchenActions from "./KitchenActions";

type OrderItem = {
  product: string
  name: string
  price: number
  quantity: number
}

type Order = {
  _id: string
  items: OrderItem[]
  totalAmount: number
  status: string
  paymentStatus: string
  pickupCode: string
  createdAt: string
  updatedAt: string
}

function CanteenDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
const [loading, setLoading] = useState(true)
const [isScannerOpen, setIsScannerOpen] = useState(false)

const [selectedStatus, setSelectedStatus] = useState('All')

const pendingOrders = orders.filter(
  (order) => order.status === 'Pending'
).length

const preparingOrders = orders.filter(
  (order) => order.status === 'Preparing'
).length

const readyOrders = orders.filter(
  (order) => order.status === 'Ready for Pickup'
).length

const completedOrders = orders.filter(
  (order) => order.status === 'Completed'
).length

  const fetchOrders = async () => {
  try {
    const response = await fetch(
      'http://localhost:5000/api/orders'
    )

    const data = await response.json()

    if (response.ok && data.success) {
      setOrders(data.orders)
    }
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  } finally {
    setLoading(false)
  }
}

useEffect(() => {
  fetchOrders()

  const interval = setInterval(() => {
    fetchOrders()
  }, 5000)

  return () => clearInterval(interval)
}, [])
  const updateOrderStatus = async (
  pickupCode: string,
  newStatus: string
) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/orders/${pickupCode}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(
        data.message || 'Failed to update order status'
      )
    }

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.pickupCode === pickupCode
          ? {
              ...order,
              status: data.order.status,
              updatedAt: data.order.updatedAt,
            }
          : order
      )
    )
  } catch (error) {
    console.error('Failed to update order status:', error)
  }
}

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50 px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Dashboard heading */}
        <div className="overflow-hidden rounded-[32px] bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 p-8 text-white shadow-2xl">

  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

    <div>

      <p className="text-sm font-bold uppercase tracking-[0.35em] text-emerald-100">
        CampusBite Kitchen
      </p>

      <h1 className="mt-3 text-5xl font-black">
        Kitchen Dashboard
      </h1>

      <p className="mt-3 max-w-2xl text-emerald-50">
        Manage live student orders, prepare food, verify QR pickups and monitor kitchen activity.
      </p>

    </div>

    <button
      type="button"
      onClick={() => setIsScannerOpen(true)}
      className="rounded-2xl bg-white px-8 py-4 font-bold text-emerald-700 shadow-lg transition hover:scale-105"
    >
      📷 Scan Pickup QR
    </button>

  </div>

</div>

        {/* Order count */}
        {/* Dashboard Statistics */}
<StatsCards
  totalOrders={orders.length}
  pendingOrders={pendingOrders}
  preparingOrders={preparingOrders}
  readyOrders={readyOrders}
  completedOrders={completedOrders}
/>

<div className="mt-8">

  <KitchenActions
    onScan={() => setIsScannerOpen(true)}
    onRefresh={fetchOrders}
  />

</div>

<StatusFilters
  selectedStatus={selectedStatus}
  setSelectedStatus={setSelectedStatus}
/>
        {/* Loading */}
        {loading && (
          <p className="mt-10 text-center font-semibold text-slate-500">
            Loading orders...
          </p>
        )}

        {/* No orders */}
        {!loading && orders.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-bold text-slate-800">
              No orders yet
            </p>
          </div>
        )}

        {/* Kitchen Board */}

{!loading && (
  <div
    className={`mt-8 grid gap-6 ${
      selectedStatus === "All"
        ? "xl:grid-cols-4"
        : "xl:grid-cols-1"
    }`}
  >
    {(selectedStatus === "All" ||
      selectedStatus === "Pending") && (
      <KitchenBoard
        title="🔴 Pending"
        status="Pending"
        orders={orders}
        updateOrderStatus={updateOrderStatus}
      />
    )}

    {(selectedStatus === "All" ||
      selectedStatus === "Preparing") && (
      <KitchenBoard
        title="🟡 Preparing"
        status="Preparing"
        orders={orders}
        updateOrderStatus={updateOrderStatus}
      />
    )}

    {(selectedStatus === "All" ||
      selectedStatus === "Ready for Pickup") && (
      <KitchenBoard
        title="🟢 Ready"
        status="Ready for Pickup"
        orders={orders}
        updateOrderStatus={updateOrderStatus}
      />
    )}

    {(selectedStatus === "All" ||
      selectedStatus === "Completed") && (
      <KitchenBoard
        title="⚫ Completed"
        status="Completed"
        orders={orders}
        updateOrderStatus={updateOrderStatus}
      />
    )}
  </div>
)}

      </div>
      <QRScanner
  isOpen={isScannerOpen}
  onClose={() => setIsScannerOpen(false)}
  onScanSuccess={async (pickupCode) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/orders/${pickupCode}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            status: 'Completed',
          }),
        }
      )

      const data = await response.json()

      if (response.ok && data.success) {
  setOrders((currentOrders) =>
    currentOrders.map((order) =>
      order.pickupCode === pickupCode
        ? {
            ...order,
            status: 'Completed',
          }
        : order
    )
  )

  await fetchOrders()

  console.log(`✅ Order ${pickupCode} completed successfully!`)
} else {
        alert('❌ Order verification failed.')
      }
    } catch (error) {
      console.error(error)
      alert('Server error.')
    }

    setIsScannerOpen(false)
  }}
/>
    </section>
  )
}

export default CanteenDashboard