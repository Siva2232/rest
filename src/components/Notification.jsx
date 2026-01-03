import React, { useEffect, useState, useRef } from "react";
import { useOrders } from "../context/OrderContext";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Notification() {
  const { orders } = useOrders();
  const navigate = useNavigate();
  const [newOrdersCount, setNewOrdersCount] = useState(0);
  const [open, setOpen] = useState(false);

  const ref = useRef();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  // Count Pending orders
  const pendingOrders = orders.filter((o) => o.status === "Pending");

  useEffect(() => {
    setNewOrdersCount(pendingOrders.length);
  }, [orders]);

  return (
    <div className="relative" ref={ref}>
      {/* Bell Icon */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // prevent dropdown closing
          setOpen(!open);
        }}
        className="relative focus:outline-none"
      >
        <Bell className="w-6 h-6 text-gray-700" />
        {newOrdersCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center animate-pulse">
            {newOrdersCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border rounded-lg z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b font-semibold text-gray-700">
            New Orders ({newOrdersCount})
          </div>

          {pendingOrders.length === 0 ? (
            <div className="p-4 text-gray-500 text-sm">No new orders</div>
          ) : (
            pendingOrders.map((order) => {
              const total = order.items.reduce(
                (sum, i) => sum + i.price * i.qty,
                0
              );
              return (
                <div
                  key={order.id}
                  onClick={() => {
                    navigate("/admin/orders"); // go to Orders page
                    setOpen(false);
                  }}
                  className="p-3 hover:bg-gray-100 cursor-pointer border-b"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-gray-800">{order.id}</span>
                    <span className="text-xs text-gray-500">Table {order.table}</span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between">
                        <span>{item.name} x {item.qty}</span>
                        <span>₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-right font-semibold mt-1">Total: ₹{total}</div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
