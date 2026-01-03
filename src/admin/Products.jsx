import { useProducts } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const { products, toggleAvailability } = useProducts();
  const navigate = useNavigate();

  return (
    <div className="p-3">
      {/* Compact Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Products</h1>
        <button
          onClick={() => navigate("/admin/products/add")}
          className="bg-black text-white px-4 py-1.5 rounded-md text-sm hover:bg-gray-800 transition"
        >
          + Add
        </button>
      </div>

      {products.length === 0 && (
        <p className="text-gray-500 text-center text-sm mt-4">No products added yet.</p>
      )}

      {/* Compact Grid / List */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-3 rounded-lg border shadow-sm flex flex-col"
          >
            {/* Smaller Image */}
            {p.image ? (
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-32 object-cover rounded-md mb-2"
              />
            ) : (
              <div className="w-full h-32 bg-gray-100 rounded-md mb-2 flex items-center justify-center">
                <span className="text-gray-400 text-4xl">🍽️</span>
              </div>
            )}

            {/* Compact Text */}
            <div className="flex-1">
              <h3 className="font-medium text-base line-clamp-1">{p.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                ₹{p.price} · {p.description || "No description"}
              </p>
            </div>

            {/* Compact Availability Toggle */}
            <button
              onClick={() => toggleAvailability(p.id)}
              className={`px-3 py-1 rounded-full text-xs mt-2 font-medium ${
                p.available
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {p.available ? "Available" : "Disabled"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}