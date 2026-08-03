import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  GraduationCap,
  IndianRupee,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
};

function Sidebar({
  activePage,
  setActivePage,
}: SidebarProps) {
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingCart,
    },
    {
      id: "menu",
      label: "Menu",
      icon: UtensilsCrossed,
    },
    {
      id: "students",
      label: "Students",
      icon: GraduationCap,
    },
    {
      id: "revenue",
      label: "Revenue",
      icon: IndianRupee,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
    },
    {
      id: "reports",
      label: "Reports",
      icon: FileText,
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-slate-800 bg-slate-950 text-white">

      <div className="border-b border-slate-800 p-8">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg">

            <UtensilsCrossed size={28} />

          </div>

          <div>

            <h1 className="text-2xl font-black">
              CampusBite
            </h1>

            <p className="text-sm text-slate-400">
              Admin Portal
            </p>

          </div>

        </div>

      </div>

      <nav className="flex-1 space-y-2 p-5">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-300 ${
                activePage === item.id
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={22} />

              <span className="font-semibold">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-6">

        <div className="rounded-2xl bg-slate-900 p-4">

          <p className="text-sm text-slate-400">
            CampusBite
          </p>

          <p className="mt-1 font-bold">
            Version 2.0
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;