import {
  Pizza,
  Coffee,
  IceCream,
  Sandwich,
  UtensilsCrossed,
  CupSoda,
} from "lucide-react";

const categories = [
  {
    title: "Meals",
    icon: <UtensilsCrossed size={34} />,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Snacks",
    icon: <Sandwich size={34} />,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Pizza",
    icon: <Pizza size={34} />,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Drinks",
    icon: <CupSoda size={34} />,
    color: "from-sky-500 to-cyan-500",
  },
  {
    title: "Coffee",
    icon: <Coffee size={34} />,
    color: "from-amber-700 to-yellow-600",
  },
  {
    title: "Desserts",
    icon: <IceCream size={34} />,
    color: "from-pink-500 to-rose-500",
  },
];

function CategorySection() {
  return (
    <section className="mb-12">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-500">
            Browse
          </p>

          <h2 className="mt-2 text-4xl font-black text-slate-900">
            Food Categories
          </h2>

        </div>

      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

        {categories.map((category) => (
          <button
            key={category.title}
            className={`group rounded-[28px] bg-gradient-to-br ${category.color} p-7 text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm">

              {category.icon}

            </div>

            <h3 className="mt-6 text-xl font-bold">
              {category.title}
            </h3>

            <p className="mt-2 text-sm text-white/90">
              Explore delicious {category.title.toLowerCase()}
            </p>

          </button>
        ))}

      </div>

    </section>
  );
}

export default CategorySection;