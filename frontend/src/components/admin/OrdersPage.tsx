import { useEffect, useState } from "react";

type OrderItem = {
  name: string;
  quantity: number;
};

type Order = {
  _id: string;
  pickupCode: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const updateOrderStatus = async (
  pickupCode: string,
  status: string
) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/orders/${pickupCode}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchOrders();
    }
  } catch (error) {
    console.error("Failed to update order:", error);
  }
};

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/orders"
      );

      const data = await response.json();

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">
        Orders Management
      </h1>

      {loading ? (
        <p className="text-slate-500">
          Loading orders...
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl bg-white shadow">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">Pickup Code</th>
                <th className="p-4 text-left">Items</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-t"
                >
                  <td className="p-4 font-semibold">
                    {order.pickupCode}
                  </td>

                  <td className="p-4">
                    {order.items
                      .map(
                        (item) =>
                          `${item.name} x${item.quantity}`
                      )
                      .join(", ")}
                  </td>

                  <td className="p-4">
                    ₹{order.totalAmount}
                  </td>

                  <td className="p-4">
  <select
  value={order.status}
  onChange={(e) =>
    updateOrderStatus(order.pickupCode, e.target.value)
  }
  className="rounded-lg border border-slate-300 px-3 py-2"
>
    <option>Pending</option>
    <option>Preparing</option>
    <option>Ready for Pickup</option>
    <option>Completed</option>
  </select>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default OrdersPage;