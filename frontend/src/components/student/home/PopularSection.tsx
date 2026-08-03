import {
  Heart,
  Star,
  Clock3,
} from "lucide-react";

const popularFoods = [
  {
    name: "Chicken Burger",
    price: "₹99",
    rating: "4.8",
    time: "10 min",
    emoji: "🍔",
  },
  {
    name: "French Fries",
    price: "₹79",
    rating: "4.7",
    time: "8 min",
    emoji: "🍟",
  },
  {
    name: "Cold Coffee",
    price: "₹69",
    rating: "4.9",
    time: "5 min",
    emoji: "☕",
  },
  {
    name: "Veg Pizza",
    price: "₹149",
    rating: "4.8",
    time: "15 min",
    emoji: "🍕",
  },
];

function PopularSection() {
  return (
    <section className="mb-14">

      <div className="mb-8">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-500">
          Students Love
        </p>

        <h2 className="mt-2 text-4xl font-black text-slate-900">
          Popular Today
        </h2>

      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

        {popularFoods.map((food) => (

          <div
            key={food.name}
            className="group overflow-hidden rounded-[30px] bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            <div className="relative flex h-56 items-center justify-center bg-gradient-to-br from-emerald-100 to-slate-100">

              <button className="absolute right-5 top-5 rounded-full bg-white p-3 shadow-lg">

                <Heart size={18} />

              </button>

              <span className="text-8xl transition duration-300 group-hover:scale-110">
                {food.emoji}
              </span>

            </div>

            <div className="p-6">

              <div className="flex items-center justify-between">

                <h3 className="text-xl font-black">
                  {food.name}
                </h3>

                <span className="font-black text-emerald-600">
                  {food.price}
                </span>

              </div>

              <div className="mt-5 flex items-center justify-between text-sm">

                <div className="flex items-center gap-2">

                  <Star
                    size={16}
                    className="text-yellow-500"
                    fill="currentColor"
                  />

                  <span className="font-semibold">
                    {food.rating}
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <Clock3 size={16} />

                  {food.time}

                </div>

              </div>

              <button className="mt-6 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 py-4 font-bold text-white transition hover:scale-[1.02]">

                Add To Cart

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default PopularSection;