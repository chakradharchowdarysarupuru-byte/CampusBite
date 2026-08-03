import { useEffect, useState } from "react";

type Product = {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  available: boolean;
};

function MenuPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

const [editingProduct, setEditingProduct] = useState<Product | null>(null);

const [newProduct, setNewProduct] = useState({
  name: "",
  description: "",
  price: "",
  category: "Meals",
  stock: "",
  emoji: "🍔",
});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/products"
      );

      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const saveProduct = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/products",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
          stock: Number(newProduct.stock),
          available: true,
          popular: false,
          rating: 4.5,
          time: "10 min",
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchProducts();

      setShowAddModal(false);

      setNewProduct({
        name: "",
        description: "",
        price: "",
        category: "Meals",
        stock: "",
        emoji: "🍔",
      });
    }
  } catch (error) {
    console.error(error);
  }
};
const deleteProduct = async (id: string) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchProducts();
    }
  } catch (error) {
    console.error("Delete failed:", error);
  }
};
const updateProduct = async () => {
  if (!editingProduct) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${editingProduct._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editingProduct),
      }
    );

    const data = await response.json();

    if (data.success) {
      fetchProducts();
      setShowEditModal(false);
      setEditingProduct(null);
    }
  } catch (error) {
    console.error("Update failed:", error);
  }
};

const filteredProducts = products.filter((product) =>
  product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

  <div>
    <h1 className="text-3xl font-bold text-slate-800">
      Menu Management
    </h1>

    <p className="text-slate-500">
      {products.length} Products Available
    </p>
  </div>

  <div className="flex gap-3">

    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="rounded-lg border px-4 py-3"
    />

    <button
      onClick={fetchProducts}
      className="rounded-lg border px-5 py-3 font-semibold hover:bg-slate-100"
    >
      Refresh
    </button>

    <button
      onClick={() => setShowAddModal(true)}
      className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600"
    >
      + Add Product
    </button>

  </div>

</div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="overflow-hidden rounded-xl bg-white shadow">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">Product</th>
                <th className="p-4 text-left">Category</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Stock</th>
                <th className="p-4 text-left">Available</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product._id}
                  className="border-t"
                >
                  <td className="p-4 font-semibold">
                    {product.name}
                  </td>

                  <td className="p-4">
                    {product.category}
                  </td>

                  <td className="p-4">
                    ₹{product.price}
                  </td>

                  <td className="p-4">
                    {product.stock}
                  </td>

                  <td className="p-4">
                    {product.available ? "✅ Yes" : "❌ No"}
                  </td>
                  <td className="p-4">
  <div className="flex gap-2">
    <button
  onClick={() => {
    setEditingProduct(product);
    setShowEditModal(true);
  }}
  className="rounded-lg bg-blue-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
>
  Edit
</button>

    <button
  onClick={() => deleteProduct(product._id)}
  className="rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
>
  Delete
</button>
  </div>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {showAddModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">

      <h2 className="mb-6 text-2xl font-bold">
        Add New Product
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              name: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        />

        <input
          type="text"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              description: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        />

        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              price: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        />

        <input
          type="number"
          placeholder="Stock"
          value={newProduct.stock}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              stock: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        />

        <input
          type="text"
          placeholder="Emoji 🍔"
          value={newProduct.emoji}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              emoji: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        />

      </div>

      <div className="mt-8 flex justify-end gap-3">

        <button
          onClick={() => setShowAddModal(false)}
          className="rounded-lg border px-5 py-3"
        >
          Cancel
        </button>

        <button
  onClick={saveProduct}
  className="rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600"
>
  Save Product
</button>

            </div>

    </div>
  </div>
)}

{showEditModal && editingProduct && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl">

      <h2 className="mb-6 text-2xl font-bold">
        Edit Product
      </h2>

      <input
        type="text"
        value={editingProduct.name}
        onChange={(e) =>
          setEditingProduct({
            ...editingProduct,
            name: e.target.value,
          })
        }
        className="mb-4 w-full rounded-lg border p-3"
      />

      <input
        type="number"
        value={editingProduct.price}
        onChange={(e) =>
          setEditingProduct({
            ...editingProduct,
            price: Number(e.target.value),
          })
        }
        className="mb-4 w-full rounded-lg border p-3"
      />

      <input
        type="number"
        value={editingProduct.stock}
        onChange={(e) =>
          setEditingProduct({
            ...editingProduct,
            stock: Number(e.target.value),
          })
        }
        className="mb-6 w-full rounded-lg border p-3"
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setShowEditModal(false)}
          className="rounded-lg border px-5 py-3"
        >
          Cancel
        </button>

        <button
  onClick={updateProduct}
  className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
>
  Save Changes
</button>

      </div>

    </div>
  </div>
)}

    </div>
  );
}

export default MenuPage;