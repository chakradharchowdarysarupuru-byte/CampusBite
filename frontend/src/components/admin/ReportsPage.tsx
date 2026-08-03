import { useEffect, useState } from "react";

type DashboardStats = {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
};

function ReportsPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    const fetchReports = async () => {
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

    fetchReports();
  }, []);

  const exportCSV = () => {
  const csv = [
    ["Report", "Value"],
    ["Total Orders", stats.totalOrders],
    ["Pending Orders", stats.pendingOrders],
    ["Completed Orders", stats.completedOrders],
    ["Total Revenue", stats.totalRevenue],
  ];

  const csvContent = csv
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "CampusBite_Report.csv";

  link.click();

  URL.revokeObjectURL(url);
};

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-slate-800">
        Reports
      </h1>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Orders Report
          </h2>

          <p>Total Orders : {stats.totalOrders}</p>

          <p className="mt-2">
            Pending : {stats.pendingOrders}
          </p>

          <p className="mt-2">
            Completed : {stats.completedOrders}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Revenue Report
          </h2>

          <p className="text-3xl font-black text-emerald-600">
            ₹{stats.totalRevenue}
          </p>

          <button
  onClick={exportCSV}
  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
>
  Export CSV Report
</button>
        </div>

      </div>
    </div>
  );
}

export default ReportsPage;