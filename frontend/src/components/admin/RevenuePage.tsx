import { useEffect, useState } from "react";

import RevenueOverview from "./dashboard/RevenueOverview";
import RevenueChart from "./dashboard/RevenueChart";
import PageHeader from "../ui/PageHeader";

type DashboardStats = {
  totalOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  averageOrder: number;
};

function RevenuePage() {
  const [stats, setStats] = useState<DashboardStats>({
  totalOrders: 0,
  totalRevenue: 0,
  todayRevenue: 0,
  weeklyRevenue: 0,
  monthlyRevenue: 0,
  yearlyRevenue: 0,
  averageOrder: 0,
});

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/admin/dashboard"
        );

        const data = await response.json();

        if (data.success) {
          setStats(data.dashboard);
        }
      } catch (error) {
        console.error("Failed to load revenue:", error);
      }
    };

    fetchRevenue();
  }, []);

  return (
    <div>

      <PageHeader
        title="Revenue Dashboard"
        subtitle="Monitor revenue performance, trends and business growth."
      />

      <RevenueOverview
  totalRevenue={stats.totalRevenue}
  todayRevenue={stats.todayRevenue}
  weeklyRevenue={stats.weeklyRevenue}
  monthlyRevenue={stats.monthlyRevenue}
  yearlyRevenue={stats.yearlyRevenue}
/>

      <div className="mt-8">
        <RevenueChart />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div className="rounded-3xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">
            Total Orders
          </p>

          <h2 className="mt-3 text-4xl font-black text-blue-600">
            {stats.totalOrders}
          </h2>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <p className="text-sm text-slate-500">
            Average Order Value
          </p>

          <h2 className="mt-3 text-4xl font-black text-purple-600">
            ₹{stats.averageOrder}
          </h2>
        </div>

      </div>

    </div>
  );
}

export default RevenuePage;