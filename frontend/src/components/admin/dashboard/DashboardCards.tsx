import {
  ShoppingCart,
  IndianRupee,
  Clock3,
  UtensilsCrossed,
} from "lucide-react";

import KpiCard from "../../ui/KpiCard";

type Props = {
  stats: {
    totalOrders: number;
    totalRevenue: number;
    pendingOrders: number;
    totalProducts: number;
  };
};

function DashboardCards({ stats }: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <KpiCard
        title="Total Orders"
        value={stats.totalOrders}
        icon={<ShoppingCart size={30} />}
        color="bg-blue-600"
      />

      <KpiCard
        title="Revenue"
        value={`₹${stats.totalRevenue}`}
        icon={<IndianRupee size={30} />}
        color="bg-emerald-600"
      />

      <KpiCard
        title="Pending Orders"
        value={stats.pendingOrders}
        icon={<Clock3 size={30} />}
        color="bg-orange-500"
      />

      <KpiCard
        title="Products"
        value={stats.totalProducts}
        icon={<UtensilsCrossed size={30} />}
        color="bg-purple-600"
      />

    </div>
  );
}

export default DashboardCards;