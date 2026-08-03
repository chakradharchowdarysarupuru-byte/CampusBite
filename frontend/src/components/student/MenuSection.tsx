import { Clock3, Search, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { categories } from "../../data/menuData";
import type { Category, Product } from '../../types/product'

type MenuSectionProps = {
  onAddToCart: (product: Product) => void
}

function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<Category>('All')

  const [search, setSearch] = useState('')

  const [menuItems, setMenuItems] =
    useState<Product[]>([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)

        const response = await fetch(
          'http://localhost:5000/api/products'
        )

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()

        if (data.success) {
          setMenuItems(data.products)
        }
      } catch (error) {
        console.error(
          'Failed to fetch products:',
          error
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' ||
      item.category === activeCategory

    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <section
  className="bg-gradient-to-br from-slate-100 via-white to-emerald-50 py-24"
  id="menu"
>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading and Search */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-500">
              Campus favourites
            </p>

            <h2 className="mt-3 text-5xl font-black tracking-tight text-slate-900">
  Explore Our Menu 🍽️
</h2>

            <p className="mt-3 max-w-xl text-slate-500">
              Fresh food, live availability and quick
              pickup from your college canteen.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4">
            <Search
              size={18}
              className="text-slate-400"
            />

            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              className="w-full bg-transparent py-3 text-sm text-slate-800 outline-none md:w-52"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mt-9 flex gap-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() =>
                setActiveCategory(category)
              }
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
                activeCategory === category
  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl'
  : 'bg-white border border-slate-200 text-slate-700 hover:-translate-y-1 hover:shadow-lg'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 px-6 py-16 text-center">
            <p className="text-lg font-bold text-slate-800">
              Loading menu...
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Getting today's items from the canteen.
            </p>
          </div>
        )}

        {/* Food Cards */}
        {!loading && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-[32px] bg-white shadow-xl transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Product Image Area */}
                <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-emerald-100 via-white to-orange-100">
                  <span className="text-9xl transition duration-500 group-hover:scale-125">
                    {item.emoji}
                  </span>

                  {item.popular && (
                    <span className="absolute left-4 top-4 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-white">
                      ⭐ Best Seller
                    </span>
                  )}

                  {!item.available && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px]">
                      <span className="rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950">
                        SOLD OUT
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Information */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-3xl font-black text-emerald-600">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.description}
                        <div className="mt-3">
  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
    {item.stock} Left
  </span>
</div>
                      </p>
                    </div>

                    <p className="text-lg font-black text-slate-950">
                      ₹{item.price}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between">

                    {/* Rating and Time */}
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1">
                        <Star
                          size={14}
                          className="fill-amber-400 text-amber-400"
                        />

                        {item.rating}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />

                        {item.time}
                      </span>
                    </div>

                    {/* Add to Cart */}
                    <button
  type="button"
  disabled={!item.available || item.stock <= 0}
  onClick={() => onAddToCart(item)}
  className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:bg-slate-300"
>
  Add To Cart
</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* No Products */}
        {!loading &&
          filteredItems.length === 0 && (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <p className="text-lg font-bold text-slate-800">
                No items found
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Try another search or category.
              </p>
            </div>
          )}

      </div>
    </section>
  )
}

export default MenuSection