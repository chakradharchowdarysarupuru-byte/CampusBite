import { useEffect, useState } from "react";
import DashboardCards from "./dashboard/DashboardCards";
import RecentOrders from "./dashboard/RecentOrders";
import TopProducts from "./dashboard/TopProducts";
import QuickActions from "./dashboard/QuickActions";
import PageHeader from "../ui/PageHeader";


type DashboardStats = {
  totalOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  pendingOrders: number;
  totalProducts: number;
};

type RecentOrder = {
  _id: string;
  pickupCode: string;
  status: string;
  totalAmount: number;
};

type TopProduct = {
  _id: string;
  name: string;
  price: number;
  stock: number;
};

type Props = {
  setActivePage: (page: string) => void;
};

function DashboardHome({
  setActivePage,
}: Props) {
  const [stats, setStats] = useState<DashboardStats>({
  totalOrders: 0,
  totalRevenue: 0,
  todayRevenue: 0,
  weeklyRevenue: 0,
  monthlyRevenue: 0,
  yearlyRevenue: 0,
  pendingOrders: 0,
  totalProducts: 0,
});
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
  "http://localhost:5000/api/admin/dashboard"
);

const data = await response.json();

if (data.success) {
  setStats(data.dashboard);
  setRecentOrders(data.recentOrders);
setTopProducts(data.topProducts);
}
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <PageHeader
  title="Dashboard Overview"
  subtitle="Monitor revenue, orders, products and business performance in real time."
/>

      <DashboardCards stats={stats} />


<div className="mt-8 grid gap-6 lg:grid-cols-2">

  <TopProducts
    products={topProducts}
  />

  <RecentOrders
    orders={recentOrders}
  />

</div>

<div className="mt-6">
  <QuickActions
  setActivePage={setActivePage}
/>
</div>
    </div>
  );
}

export default DashboardHome;