import { createContext, useContext, useState, useEffect } from "react";

const OrderContext = createContext();

const getOrdersFromStorage = () =>
  JSON.parse(localStorage.getItem("orders")) || [];

const setOrdersToStorage = (orders) => {
  localStorage.setItem("orders", JSON.stringify(orders));
  window.dispatchEvent(new Event("storage"));
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(getOrdersFromStorage());

  // Sync across tabs
  useEffect(() => {
    const sync = () => setOrders(getOrdersFromStorage());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const addOrder = (order) => {
    const updated = [...orders, order];
    setOrders(updated);
    setOrdersToStorage(updated);
  };

  const updateOrderStatus = (id, status) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updated);
    setOrdersToStorage(updated);
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);
