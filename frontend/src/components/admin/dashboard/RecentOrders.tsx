import SectionCard from "../../ui/SectionCard";

type Order = {
  _id: string;
  pickupCode: string;
  totalAmount: number;
  status: string;
};

type Props = {
  orders: Order[];
};

function getStatusColor(status: string) {
  switch (status) {
    case "Completed":
      return "bg-emerald-100 text-emerald-700";
    case "Pending":
      return "bg-red-100 text-red-700";
    case "Preparing":
      return "bg-amber-100 text-amber-700";
    default:
      return "bg-blue-100 text-blue-700";
  }
}

function RecentOrders({ orders }: Props) {
  return (
    <SectionCard title="Recent Orders">

      <div className="overflow-hidden rounded-2xl border border-slate-200">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">Pickup</th>

              <th className="p-4 text-left">Amount</th>

              <th className="p-4 text-left">Status</th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (

              <tr
                key={order._id}
                className="transition hover:bg-slate-50"
              >

                <td className="p-4 font-bold">
                  {order.pickupCode}
                </td>

                <td className="p-4 font-semibold">
                  ₹{order.totalAmount}
                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </SectionCard>
  );
}

export default RecentOrders;