import SectionCard from "../../ui/SectionCard";

type Props = {
  setActivePage: (page: string) => void;
};

function QuickActions({ setActivePage }: Props) {
  const actions = [
    {
      title: "Add Product",
      icon: "🍔",
      color: "from-emerald-500 to-teal-500",
      page: "menu",
    },
    {
      title: "View Orders",
      icon: "📦",
      color: "from-blue-500 to-cyan-500",
      page: "orders",
    },
    {
      title: "Generate Report",
      icon: "📊",
      color: "from-purple-500 to-indigo-500",
      page: "reports",
    },
  ];

  return (
    <SectionCard title="Quick Actions">
      <div className="space-y-5">
        {actions.map((action) => (
          <button
            key={action.title}
            onClick={() => setActivePage(action.page)}
            className={`w-full rounded-3xl bg-gradient-to-r ${action.color} p-6 text-left text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-2xl`}
          >
            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl">
                {action.icon}
              </div>

              <div>
                <p className="text-xl font-bold">
                  {action.title}
                </p>

                <p className="text-sm text-white/80">
                  Open {action.title}
                </p>
              </div>

            </div>
          </button>
        ))}
      </div>
    </SectionCard>
  );
}

export default QuickActions;