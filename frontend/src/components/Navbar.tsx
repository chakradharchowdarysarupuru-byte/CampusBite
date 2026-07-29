import { MapPin, ShoppingBag, UserRound } from 'lucide-react'

type NavbarProps = {
  cartCount: number
  onCartClick: () => void
}

function Navbar({ cartCount, onCartClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* CampusBite Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
            <ShoppingBag size={22} strokeWidth={2.3} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-950">
              Campus<span className="text-emerald-500">Bite</span>
            </h1>

            <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
              <MapPin size={12} />
              <span>College Canteen</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Cart */}
          <button
            type="button"
            onClick={onCartClick}
            aria-label="Open cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Student Profile */}
          <button
            type="button"
            className="flex h-11 items-center gap-2 rounded-full bg-slate-950 px-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:px-4"
          >
            <UserRound size={17} />

            <span className="hidden sm:inline">
              Student
            </span>
          </button>

        </div>
      </div>
    </header>
  )
}

export default Navbar