import { Search, Sparkles, SlidersHorizontal } from "lucide-react";

function SearchSection() {
  return (
    <section className="mb-10">

      <div className="rounded-[32px] bg-white p-6 shadow-xl">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-500">
              CampusBite
            </p>

            <h2 className="mt-2 text-4xl font-black text-slate-900">
              Find Your Favorite Food 🍔
            </h2>

            <p className="mt-2 text-slate-500">
              Search meals, snacks, drinks and desserts instantly.
            </p>

          </div>

          <div className="flex gap-3">

            <button className="rounded-2xl bg-emerald-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105">
              Today's Offers
            </button>

            <button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 transition hover:bg-slate-100">
              <SlidersHorizontal />
            </button>

          </div>

        </div>

        <div className="mt-8 flex items-center rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 shadow-inner">

          <Search
            size={22}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search Burger, Pizza, Coffee..."
            className="ml-4 flex-1 bg-transparent text-lg outline-none placeholder:text-slate-400"
          />

          <button className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105">

            <div className="flex items-center gap-2">

              <Sparkles size={18} />

              Search

            </div>

          </button>

        </div>

      </div>

    </section>
  );
}

export default SearchSection;