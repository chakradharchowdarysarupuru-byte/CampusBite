import {
  MapPin,
  ShoppingBag,
  UserRound,
} from "lucide-react";

type NavbarProps = {
  cartCount: number;
  onCartClick: () => void;
};

function Navbar({
  cartCount,
  onCartClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/80 backdrop-blur-2xl shadow-sm">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl">

            <ShoppingBag size={26} />

          </div>

          <div>

            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              Campus<span className="text-emerald-500">Bite</span>
            </h1>

            <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">

              <MapPin size={14} />

              College Smart Canteen

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-3">


          {/* Cart */}

          <button
            onClick={onCartClick}
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl"
          >

            <ShoppingBag size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}

          </button>

          {/* Student */}

          <button className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-3 text-white shadow-lg transition hover:scale-105">

            <UserRound size={18} />

            <div className="hidden text-left md:block">

              <p className="text-xs text-slate-300">
                Welcome
              </p>

              <p className="font-bold">
                Student
              </p>

            </div>

          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;