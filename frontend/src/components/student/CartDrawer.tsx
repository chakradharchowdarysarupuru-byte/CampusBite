import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import type { CartItem } from "../../types/product";

type CartDrawerProps = {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onIncrease: (_id: string) => void;
  onDecrease: (_id: string) => void;
  onRemove: (_id: string) => void;
  onCheckout: () => void;
};

function CartDrawer({
  isOpen,
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: CartDrawerProps) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
  <>
    {/* Overlay */}
    <div
      onClick={onClose}
      className={`fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-md transition-all duration-300 ${
        isOpen
          ? "visible opacity-100"
          : "invisible opacity-0"
      }`}
    />

    {/* Cart Drawer */}
    <aside
      className={`fixed right-0 top-0 z-[70] flex h-screen w-full max-w-md flex-col overflow-hidden bg-gradient-to-b from-slate-50 via-white to-emerald-50 shadow-2xl transition-transform duration-300 ${
        isOpen
          ? "translate-x-0"
          : "translate-x-full"
      }`}
    >
              {/* Header */}
        <div className="rounded-b-[32px] bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 px-6 py-7 text-white shadow-xl">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-100">
                CampusBite
              </p>

              <h2 className="mt-2 text-3xl font-black">
                🛒 Your Cart
              </h2>

              <p className="mt-2 text-sm text-emerald-100">
                {cartItems.length} Item
                {cartItems.length !== 1 ? "s" : ""}
              </p>

            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 transition hover:rotate-90 hover:bg-white/30"
            >
              <X size={20} />
            </button>

          </div>

        </div>

                {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">

          {cartItems.length === 0 ? (

            <div className="flex h-full flex-col items-center justify-center text-center">

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
                <ShoppingBag
                  size={42}
                  className="text-emerald-600"
                />
              </div>

              <h3 className="mt-6 text-2xl font-black text-slate-900">
                Your Cart is Empty
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Browse the menu and add your favourite meals to start ordering.
              </p>

            </div>

          ) : (

            <div className="space-y-5">

              {cartItems.map((item) => (

                <div
                  key={item._id}
                  className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >

                  <div className="flex gap-4">

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-100 via-amber-50 to-emerald-100 text-5xl">
                      {item.emoji}
                    </div>

                    <div className="flex-1">

                      <div className="flex items-start justify-between">

                        <div>

                          <h3 className="text-lg font-black text-slate-900">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-emerald-600">
                            ₹{item.price}
                          </p>

                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item._id)}
                          className="rounded-full bg-red-50 p-2 text-red-500 transition hover:scale-110 hover:bg-red-100"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                      <div className="mt-5 flex items-center justify-between">

                        <div className="flex items-center rounded-2xl bg-slate-100 p-1 shadow-inner">

                          <button
                            type="button"
                            onClick={() => onDecrease(item._id)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-white hover:shadow"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="w-10 text-center font-bold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => onIncrease(item._id)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-white hover:shadow"
                          >
                            <Plus size={16} />
                          </button>

                        </div>

                        <p className="text-2xl font-black text-emerald-600">
                          ₹{item.price * item.quantity}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

                {/* Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-200 bg-gradient-to-r from-white to-emerald-50 p-6">

            <div className="space-y-3">

              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-bold text-emerald-600">
                  FREE
                </span>
              </div>

              <div className="flex justify-between border-t pt-3">
                <span className="text-lg font-bold">
                  Total
                </span>

                <span className="text-3xl font-black text-emerald-600">
                  ₹{total}
                </span>
              </div>

            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-5 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.02]"
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </aside>

    </>

  );
}

export default CartDrawer;