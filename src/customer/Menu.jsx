import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { useSearchParams, Link } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";

export default function Menu() {
  const { products } = useProducts();
  const { addToCart, table, setTable, cart = [] } = useCart();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Read table number from URL query
  useEffect(() => {
    const t = searchParams.get("table");
    if (t) setTable(t);
  }, [searchParams, setTable]);

  // Compute unique categories
  const allCategories = useMemo(() => {
    const cats = products
      .filter((p) => p.available)
      .map((p) => p.category || "Other");
    const unique = [...new Set(cats)].sort((a, b) => a.localeCompare(b));
    return ["All", ...unique];
  }, [products]);

  // Filter + sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => p.available);

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (p) => (p.category || "Other") === selectedCategory
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query)
      );
    }

    const sorted = [...filtered];
    if (sortBy === "price-low") {
      sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === "name") {
      sorted.sort((a, b) => a.name?.localeCompare(b.name));
    }

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  // Cart item count
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  if (!products.length) {
    return <p className="text-center mt-8 text-gray-600">No products available</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 bg-white shadow-sm z-20">
        <div className="px-3 py-2 max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-center">Menu</h1>
          {/* {table && (
            <p className="text-center text-base text-gray-600 mt-1">
              Table <span className="font-semibold text-blue-600">#{table}</span>
            </p>
          )} */}

          {/* Compact Search Bar */}
          <div className="relative mt-3">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2.5 pl-10 pr-9 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-lg"
              >
                ✕
              </button>
            )}
          </div>

          {/* Compact Horizontal Categories */}
          {allCategories.length > 1 && (
            <div className="overflow-x-auto scrollbar-hide -mx-3 px-3 mt-3">
              <div className="flex gap-2">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Compact Sort & Count */}
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-600">
              {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="default">Default</option>
              <option value="name">Name A–Z</option>
              <option value="price-low">Low → High</option>
              <option value="price-high">High → Low</option>
            </select>
          </div>
        </div>
      </header>

      {/* Compact Main Grid */}
      <main className="px-3 pt-3 max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-lg text-gray-600">No items found</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSortBy("default");
              }}
              className="mt-3 text-blue-600 text-sm underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
            ))}
          </div>
        )}
      </main>

      {/* Smaller Floating Cart Button */}
      {totalItems > 0 && (
        <Link
          to={`/cart${table ? `?table=${table}` : ""}`}
          className="fixed bottom-4 right-4 z-30"
        >
          <div className="relative bg-blue-600 hover:bg-blue-700 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl transition-all">
            <span className="text-2xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          </div>
        </Link>
      )}
    </div>
  );
}