import { ArrowRight, Clock3, QrCode, Search, Sparkles } from 'lucide-react'

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-white to-emerald-50">
      {/* Background decoration */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-24">

        {/* LEFT SIDE */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            <Sparkles size={16} />
            Smart campus ordering
          </div>

          <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Your break is for
            <span className="text-emerald-500"> chilling,</span>
            <br />
            not waiting.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Order your favourite canteen food before the rush, pay online,
            receive your QR code and collect your order in seconds.
          </p>

          {/* Search */}
          <div className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60">
            <div className="flex flex-1 items-center gap-3 px-3">
              <Search className="text-slate-400" size={20} />

              <input
                type="text"
                placeholder="Search samosa, coffee, sandwich..."
                className="w-full bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>

            <button
              type="button"
              className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-105 sm:flex"
            >
              Explore Menu
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Small benefits */}
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-slate-600">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Clock3 size={16} />
              </div>
              Skip long queues
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <QrCode size={16} />
              </div>
              Instant QR pickup
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 shadow-2xl">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Today's rush</p>
                <h2 className="mt-1 text-2xl font-bold text-white">
                  Beat the queue ⚡
                </h2>
              </div>

              <div className="rounded-2xl bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-400">
                🟢 LIVE
              </div>
            </div>

            <div className="mt-8 rounded-3xl bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Average pickup
                  </p>

                  <p className="mt-2 text-4xl font-black text-slate-950">
                    45 sec
                  </p>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <QrCode size={30} />
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    Order
                  </span>

                  <span className="font-bold text-slate-900">
                    #CB1048
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">
                    Status
                  </span>

                  <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-700">
                    Ready for pickup
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/5 p-4 text-center">
                <p className="text-xl font-bold text-white">3</p>
                <p className="mt-1 text-xs text-slate-400">Items</p>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-center">
                <p className="text-xl font-bold text-white">₹60</p>
                <p className="mt-1 text-xs text-slate-400">Paid</p>
              </div>

              <div className="rounded-2xl bg-white/5 p-4 text-center">
                <p className="text-xl font-bold text-emerald-400">✓</p>
                <p className="mt-1 text-xs text-slate-400">Verified</p>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:-left-10">
            <p className="text-xs font-medium text-slate-500">
              Queue time saved
            </p>

            <p className="mt-1 text-xl font-black text-emerald-500">
              Save up to 8 mins
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection