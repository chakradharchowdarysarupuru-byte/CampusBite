import SectionCard from "../../ui/SectionCard";

type Product = {
  _id: string;
  name: string;
  price: number;
  stock: number;
};

type Props = {
  products: Product[];
};

function TopProducts({ products }: Props) {
  return (
    <SectionCard title="🔥 Top Products">
      <div className="space-y-4">
        {products.map((product, index) => (
          <div
            key={product._id}
            className="flex items-center justify-between rounded-2xl border border-slate-100 p-4 hover:bg-slate-50"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 font-bold text-emerald-700">
                #{index + 1}
              </div>

              <div>
                <p className="font-bold">{product.name}</p>
                <p className="text-sm text-slate-500">
                  ₹{product.price}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              Stock: {product.stock}
            </span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default TopProducts;