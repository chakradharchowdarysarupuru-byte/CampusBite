import type { ReactNode } from "react";
import { TrendingUp } from "lucide-react";

type Props = {
  title: string;
  value: string | number;
  icon: ReactNode;
  color: string;
};

function KpiCard({
  title,
  value,
  icon,
  color,
}: Props) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>

          <h2 className="mt-4 text-4xl font-black text-slate-900">
            {value}
          </h2>

          <div className="mt-4 flex items-center gap-2 text-emerald-600">

            <TrendingUp size={18} />

            <span className="text-sm font-semibold">
              +12% this month
            </span>

          </div>

        </div>

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl ${color} text-white shadow-lg`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default KpiCard;