type OrderItem = {
  product: string;
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  pickupCode: string;
};

type OrderCardProps = {
  order: Order;
  updateOrderStatus: (
    pickupCode: string,
    newStatus: string
  ) => void;
};

function OrderCard({
  order,
  updateOrderStatus,
}: OrderCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-5 text-white">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-xs uppercase tracking-[0.25em] text-emerald-100">
              Pickup Code
            </p>

            <h2 className="mt-1 text-2xl font-black">
              {order.pickupCode}
            </h2>

          </div>

          <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold backdrop-blur">
            {order.status}
          </span>

        </div>

      </div>

      <div className="p-5">

        <div className="space-y-3">

          {order.items.map((item) => (

            <div
              key={`${order._id}-${item.product}`}
              className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"
            >

              <div>

                <p className="font-bold text-slate-800">
                  {item.name}
                </p>

                <p className="text-sm text-slate-500">
                  ₹{item.price} × {item.quantity}
                </p>

              </div>

              <p className="font-black text-slate-900">
                ₹{item.price * item.quantity}
              </p>

            </div>

          ))}

        </div>

        <div className="my-5 border-t border-slate-200"></div>

        <div className="flex items-center justify-between">

          <span className="font-semibold text-slate-500">
            Order Total
          </span>

          <span className="text-2xl font-black text-emerald-600">
            ₹{order.totalAmount}
          </span>

        </div>

        <div className="mt-2 flex items-center justify-between">

          <span className="text-sm text-slate-500">
            Payment
          </span>

          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
            {order.paymentStatus}
          </span>

        </div>

        <div className="mt-6">

          {order.status === "Pending" && (
            <button
              onClick={() =>
                updateOrderStatus(
                  order.pickupCode,
                  "Preparing"
                )
              }
              className="w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 font-bold text-white transition hover:scale-[1.02]"
            >
              Start Preparing
            </button>
          )}

          {order.status === "Preparing" && (
            <button
              onClick={() =>
                updateOrderStatus(
                  order.pickupCode,
                  "Ready for Pickup"
                )
              }
              className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 py-3 font-bold text-white transition hover:scale-[1.02]"
            >
              Ready for Pickup
            </button>
          )}

          {order.status === "Ready for Pickup" && (
            <button
              onClick={() =>
                updateOrderStatus(
                  order.pickupCode,
                  "Completed"
                )
              }
              className="w-full rounded-2xl bg-gradient-to-r from-slate-800 to-slate-950 py-3 font-bold text-white transition hover:scale-[1.02]"
            >
              Complete Order
            </button>
          )}

          {order.status === "Completed" && (
            <div className="rounded-2xl bg-emerald-100 py-3 text-center font-bold text-emerald-700">
              ✅ Order Completed
            </div>
          )}

        </div>

      </div>

    </article>
  );
}

export default OrderCard;