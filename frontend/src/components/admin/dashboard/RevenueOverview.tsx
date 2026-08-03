import SectionCard from "../../ui/SectionCard";

type Props = {
  totalRevenue: number;
  todayRevenue: number;
  weeklyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
};

function RevenueOverview({
  totalRevenue,
  todayRevenue,
  weeklyRevenue,
  monthlyRevenue,
  yearlyRevenue,
}: Props) {
  const cards = [
    {
      title: "Today's Revenue",
      value: `₹${todayRevenue}`,
      color: "from-emerald-500 to-green-500",
    },
    {
      title: "Weekly Revenue",
      value: `₹${weeklyRevenue}`,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Monthly Revenue",
      value: `₹${monthlyRevenue}`,
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Yearly Revenue",
      value: `₹${yearlyRevenue}`,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue}`,
      color: "from-slate-700 to-slate-900",
    },
  ];

  return (
    <SectionCard title="Revenue Overview">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`rounded-3xl bg-gradient-to-r ${card.color} p-6 text-white shadow-lg transition duration-300 hover:scale-105`}
          >
            <p className="text-sm opacity-90">
              {card.title}
            </p>

            <h2 className="mt-4 text-4xl font-black">
              {card.value}
            </h2>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default RevenueOverview;