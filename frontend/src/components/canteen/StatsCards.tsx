import {
  ClipboardList,
  Clock3,
  ChefHat,
  PackageCheck,
  CheckCircle2,
} from "lucide-react";

type StatsCardsProps = {
  totalOrders: number;
  pendingOrders: number;
  preparingOrders: number;
  readyOrders: number;
  completedOrders: number;
};

const stats = (
  totalOrders: number,
  pendingOrders: number,
  preparingOrders: number,
  readyOrders: number,
  completedOrders: number
) => [
  {
    title: "Total Orders",
    value: totalOrders,
    icon: ClipboardList,
    color: "bg-blue-600",
  },
  {
    title: "Pending",
    value: pendingOrders,
    icon: Clock3,
    color: "bg-red-500",
  },
  {
    title: "Preparing",
    value: preparingOrders,
    icon: ChefHat,
    color: "bg-amber-500",
  },
  {
    title: "Ready",
    value: readyOrders,
    icon: PackageCheck,
    color: "bg-emerald-500",
  },
  {
    title: "Completed",
    value: completedOrders,
    icon: CheckCircle2,
    color: "bg-slate-700",
  },
];

function StatsCards(props: StatsCardsProps) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
      {stats(
        props.totalOrders,
        props.pendingOrders,
        props.preparingOrders,
        props.readyOrders,
        props.completedOrders
      ).map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-4 text-4xl font-black text-slate-900">
                  {card.value}
                </h2>

              </div>

              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${card.color} text-white`}
              >
                <Icon size={30} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;