import {
  Flame,
  ArrowRight,
  Star,
} from "lucide-react";

const featuredFoods = [
  {
    name: "Chicken Burger",
    price: "₹99",
    offer: "20% OFF",
    rating: "4.8",
    emoji: "🍔",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Cold Coffee",
    price: "₹69",
    offer: "Best Seller",
    rating: "4.9",
    emoji: "☕",
    color: "from-amber-600 to-yellow-500",
  },
  {
    name: "Veg Pizza",
    price: "₹149",
    offer: "Hot Deal",
    rating: "4.7",
    emoji: "🍕",
    color: "from-emerald-500 to-teal-500",
  },
];

function FeaturedSection() {
  return (
    <section className="mb-14">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
            Featured
          </p>

          <h2 className="mt-2 flex items-center gap-3 text-4xl font-black text-slate-900">
            <Flame className="text-orange-500" />
            Today's Specials
          </h2>

        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-emerald-500">
          View All
          <ArrowRight size={18} />
        </button>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {featuredFoods.map((food) => (

          <div
            key={food.name}
            className={`rounded-[32px] bg-gradient-to-br ${food.color} p-8 text-white shadow-2xl transition duration-300 hover:-translate-y-2 hover:shadow-3xl`}
          >

            <div className="flex items-center justify-between">

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold backdrop-blur-sm">
                {food.offer}
              </span>

              <span className="text-6xl">
                {food.emoji}
              </span>

            </div>

            <h3 className="mt-8 text-3xl font-black">
              {food.name}
            </h3>

            <div className="mt-6 flex items-center justify-between">

              <div>

                <p className="text-sm text-white/80">
                  Starting From
                </p>

                <p className="text-3xl font-black">
                  {food.price}
                </p>

              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-white/20 px-4 py-3 backdrop-blur-sm">

                <Star
                  size={18}
                  fill="white"
                />

                <span className="font-bold">
                  {food.rating}
                </span>

              </div>

            </div>

            <button className="mt-8 w-full rounded-2xl bg-white py-4 text-lg font-bold text-slate-900 transition hover:scale-[1.02]">
              Order Now
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FeaturedSection;