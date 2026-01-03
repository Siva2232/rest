import { createContext, useContext, useEffect, useState } from "react";
import d1 from "../assets/images/d1.png";
import d2 from "../assets/images/d2.png";
import d3 from "../assets/images/d3.png";


/* ---------- Mock Products ---------- */
const MOCK_PRODUCTS = [
  {
    id: "PROD-001",
    name: "Chicken Biryani",
    price: 220,
    description: "Aromatic & spicy",
    category: "Biryani",
    image: d1,
    available: true,
  },
  {
    id: "PROD-002",
    name: "Paneer Butter Masala",
    price: 180,
    description: "Creamy & delicious",
    category: "Curry",
    image: d2,
    available: true,
  },
  {
    id: "PROD-003",
    name: "Veg Noodles",
    price: 150,
    description: "Stir-fried with veggies",
    category: "Noodles",
    image: d3,
    available: true,
  },
  {
    id: "PROD-004",
    name: "Mutton Curry",
    price: 250,
    description: "Rich & spicy mutton curry",
    category: "Curry",
    image: d3,
    available: true,
  },
  {
    id: "PROD-005",
    name: "Veg Salad",
    price: 120,
    description: "Fresh garden vegetables",
    category: "Salad",
    image: d2,
    available: true,
  },
];

/* ---------- Helpers ---------- */
const getProducts = () => {
  const stored = JSON.parse(localStorage.getItem("products"));
  if (stored && stored.length > 0) return stored;

  // If no products exist, add mock products
  localStorage.setItem("products", JSON.stringify(MOCK_PRODUCTS));
  return MOCK_PRODUCTS;
};

const setProductsToStorage = (data) => {
  localStorage.setItem("products", JSON.stringify(data));
  window.dispatchEvent(new Event("storage"));
};

/* ---------- Context ---------- */
const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(getProducts());

  /* Sync between admin & website */
  useEffect(() => {
    const sync = () => setProducts(getProducts());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  /* Admin Actions */
  const addProduct = (product) => {
    const updated = [...products, product];
    setProducts(updated);
    setProductsToStorage(updated);
  };

  const updateProduct = (id, data) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, ...data } : p
    );
    setProducts(updated);
    setProductsToStorage(updated);
  };

  const toggleAvailability = (id) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, available: !p.available } : p
    );
    setProducts(updated);
    setProductsToStorage(updated);
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, toggleAvailability }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
