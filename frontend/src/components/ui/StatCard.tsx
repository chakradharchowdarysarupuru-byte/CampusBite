type Props = {
  title: string;
  value: string | number;
  color: string;
};

function StatCard({
  title,
  value,
  color,
}: Props) {
  return (
    <div className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className={`absolute left-0 top-0 h-full w-2 ${color.replace("text", "bg")}`}></div>

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>

          <h2 className={`mt-5 text-5xl font-black ${color}`}>
            {value}
          </h2>

        </div>

        <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-bold text-emerald-600">
          ▲ 12%
        </div>

      </div>

      <div className="mt-7 h-2 overflow-hidden rounded-full bg-slate-100">

        <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500 group-hover:w-full"></div>

      </div>

    </div>
  );
}

export default StatCard;