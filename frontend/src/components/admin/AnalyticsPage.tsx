import { useEffect, useState } from "react";

type AnalyticsData = {
  pendingOrders: number;
  preparingOrders: number;
  readyOrders: number;
  completedOrders: number;
  totalOrders: number;
};

function AnalyticsPage() {
  const [stats, setStats] = useState<AnalyticsData>({
    pendingOrders: 0,
    preparingOrders: 0,
    readyOrders: 0,
    completedOrders: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/admin/dashboard"
        );

        const data = await response.json();

        if (data.success) {
          setStats(data.dashboard);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchAnalytics();
  }, []);

  const completionRate =
    stats.totalOrders === 0
      ? 0
      : Math.round(
          (stats.completedOrders / stats.totalOrders) * 100
        );

  return (
    <div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Analytics Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Monitor live order performance and kitchen efficiency.
        </p>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-5">

        <div className="rounded-2xl bg-red-50 p-6 shadow">
          <p className="text-sm font-semibold text-red-700">
            Pending
          </p>

          <h2 className="mt-2 text-4xl font-black text-red-600">
            {stats.pendingOrders}
          </h2>
        </div>

        <div className="rounded-2xl bg-amber-50 p-6 shadow">
          <p className="text-sm font-semibold text-amber-700">
            Preparing
          </p>

          <h2 className="mt-2 text-4xl font-black text-amber-600">
            {stats.preparingOrders}
          </h2>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-6 shadow">
          <p className="text-sm font-semibold text-emerald-700">
            Ready
          </p>

          <h2 className="mt-2 text-4xl font-black text-emerald-600">
            {stats.readyOrders}
          </h2>
        </div>

        <div className="rounded-2xl bg-slate-100 p-6 shadow">
          <p className="text-sm font-semibold text-slate-700">
            Completed
          </p>

          <h2 className="mt-2 text-4xl font-black text-slate-800">
            {stats.completedOrders}
          </h2>
        </div>

        <div className="rounded-2xl bg-blue-50 p-6 shadow">
          <p className="text-sm font-semibold text-blue-700">
            Total Orders
          </p>

          <h2 className="mt-2 text-4xl font-black text-blue-600">
            {stats.totalOrders}
          </h2>
        </div>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Completion Progress
          </h2>

          <div className="h-5 overflow-hidden rounded-full bg-slate-200">

            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-700"
              style={{
                width: `${completionRate}%`,
              }}
            />

          </div>

          <p className="mt-4 text-lg font-bold text-emerald-600">
            {completionRate}% Orders Completed
          </p>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Kitchen Performance
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Pending Orders</span>
              <span className="font-bold">
                {stats.pendingOrders}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Preparing Orders</span>
              <span className="font-bold">
                {stats.preparingOrders}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Ready for Pickup</span>
              <span className="font-bold">
                {stats.readyOrders}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Completed Orders</span>
              <span className="font-bold">
                {stats.completedOrders}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsPage;