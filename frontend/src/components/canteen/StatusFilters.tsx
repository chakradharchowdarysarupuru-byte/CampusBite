import {
  ClipboardList,
  Clock3,
  ChefHat,
  PackageCheck,
  CheckCircle2,
} from "lucide-react";

type StatusFiltersProps = {
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
};

const filters = [
  {
    label: "All",
    icon: ClipboardList,
  },
  {
    label: "Pending",
    icon: Clock3,
  },
  {
    label: "Preparing",
    icon: ChefHat,
  },
  {
    label: "Ready for Pickup",
    icon: PackageCheck,
  },
  {
    label: "Completed",
    icon: CheckCircle2,
  },
];

function StatusFilters({
  selectedStatus,
  setSelectedStatus,
}: StatusFiltersProps) {
  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">

      <div className="flex flex-wrap gap-3">

        {filters.map((filter) => {
          const Icon = filter.icon;

          return (
            <button
              key={filter.label}
              onClick={() => setSelectedStatus(filter.label)}
              className={`flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold transition-all duration-300 ${
                selectedStatus === filter.label
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Icon size={18} />

              {filter.label}
            </button>
          );
        })}

      </div>

    </div>
  );
}

export default StatusFilters;