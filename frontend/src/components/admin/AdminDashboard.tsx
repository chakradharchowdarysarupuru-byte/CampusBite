import { useState } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import DashboardHome from "./DashboardHome";
import OrdersPage from "./OrdersPage";
import MenuPage from "./MenuPage";
import StudentsPage from "./StudentsPage";
import RevenuePage from "./RevenuePage";
import AnalyticsPage from "./AnalyticsPage";
import ReportsPage from "./ReportsPage";
import SettingsPage from "./SettingsPage";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-emerald-50">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="flex flex-1 flex-col">

        <div className="p-6 pb-0">
          <Topbar
  setActivePage={setActivePage}
/>
        </div>

        <main className="flex-1 overflow-y-auto p-6">

          <div className="rounded-[34px] bg-white p-8 shadow-xl">

            {activePage === "dashboard" && <DashboardHome
  setActivePage={setActivePage}
/>}
            {activePage === "orders" && <OrdersPage />}
            {activePage === "menu" && <MenuPage />}
            {activePage === "students" && <StudentsPage />}
            {activePage === "revenue" && <RevenuePage />}
            {activePage === "analytics" && <AnalyticsPage />}
            {activePage === "reports" && <ReportsPage />}
            {activePage === "settings" && <SettingsPage />}

          </div>

        </main>

      </div>

    </div>
  );
}

export default AdminDashboard;