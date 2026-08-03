import {
  Clock3,
  ChefHat,
  PackageCheck,
  CheckCircle2,
} from "lucide-react";

import OrderCard from "./OrderCard";
import type { ReactNode } from "react";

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

type KitchenBoardProps = {
  title: string;
  status: string;
  orders: Order[];
  updateOrderStatus: (
    pickupCode: string,
    newStatus: string
  ) => void;
};

function KitchenBoard({
  title,
  status,
  orders,
  updateOrderStatus,
}: KitchenBoardProps) {
  const filteredOrders = orders.filter(
    (order) => order.status === status
  );

  const boardStyles: Record<
  string,
  {
    color: string;
    icon: ReactNode;
  }
> = {
    Pending: {
      color: "border-red-500",
      icon: <Clock3 size={20} />,
    },
    Preparing: {
      color: "border-amber-500",
      icon: <ChefHat size={20} />,
    },
    "Ready for Pickup": {
      color: "border-emerald-500",
      icon: <PackageCheck size={20} />,
    },
    Completed: {
      color: "border-slate-700",
      icon: <CheckCircle2 size={20} />,
    },
  };

  const style = boardStyles[status];

  return (
    <div
      className={`rounded-3xl border-t-4 ${style.color} bg-white p-5 shadow-lg`}
    >
      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          {style.icon}

          <h2 className="text-xl font-black">
            {title}
          </h2>

        </div>

        <div className="rounded-full bg-slate-100 px-4 py-2 font-bold">
          {filteredOrders.length}
        </div>

      </div>

      <div className="space-y-4">

        {filteredOrders.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 py-10 text-center text-slate-400">
            No Orders
          </div>
        ) : (
          filteredOrders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              updateOrderStatus={updateOrderStatus}
            />
          ))
        )}

      </div>
    </div>
  );
}

export default KitchenBoard;