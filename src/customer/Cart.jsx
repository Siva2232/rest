import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { generateId } from "../utils/generateId";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Cart() {
  const {
    cart,
    table,
    setTable,
    clearCart,
    totalAmount,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const [notes, setNotes] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [placedDetails, setPlacedDetails] = useState(null);

  const placeOrder = () => {
    if (!table || cart.length === 0) return;

    const orderId = generateId("ORD");
    const currentTotal = totalAmount;

    addOrder({
      id: orderId,
      table,
      items: cart,
      status: "Preparing",
      createdAt: new Date().toISOString(),
      notes: notes.trim(),
    });

    localStorage.setItem("lastOrderId", orderId);

    setPlacedDetails({
      orderId,
      table,
      total: currentTotal,
      notes: notes.trim(),
    });

    clearCart();
    setNotes("");
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 bg-white shadow-sm z-20 px-4 py-3">
        <div className="max-w-md mx-auto w-full">
          <div className="flex justify-between items-center mb-3">
            <Link
              to={`/menu${table ? `?table=${table}` : ""}`}
              className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline"
            >
              ← Back
            </Link>
            <h1 className="text-lg font-bold">Cart</h1>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-red-600 text-sm font-medium hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          {/* Compact Table Selection */}
          <div className="flex items-center justify-center gap-2">
            <label className="text-sm font-medium text-gray-700">Table</label>
            <input
              type="number"
              min="1"
              placeholder="5"
              value={table || ""}
              onChange={(e) => setTable(e.target.value)}
              className="w-16 px-3 py-2 text-center text-base font-semibold border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            {table && (
              <span className="text-xl font-bold text-blue-600">#{table}</span>
            )}
          </div>
        </div>
      </header>

      {/* Compact Main Content */}
      <main className="flex-1 overflow-y-auto px-4 pb-24 max-w-md mx-auto w-full">
        {showSuccess ? (
          // Compact Success Card
          <div className="flex-1 flex items-center justify-center py-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full text-center">
              <div className="text-6xl mb-4">✓</div>
              <h2 className="text-xl font-bold mb-3">Order Placed!</h2>
              <p className="text-base text-gray-700 mb-1">
                Table #{placedDetails.table}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                ID: {placedDetails.orderId}
              </p>
              <p className="text-xl font-bold text-green-600 my-4">
                ₹{placedDetails.total.toFixed(2)}
              </p>

              {placedDetails.notes && (
                <div className="bg-gray-50 rounded-xl p-3 mb-6 text-left text-sm">
                  <p className="font-medium text-gray-600 mb-1">Notes:</p>
                  <p className="text-gray-800">"{placedDetails.notes}"</p>
                </div>
              )}

              <div className="space-y-3">
                <button
                  onClick={() => navigate("/order-summary")}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base py-3 rounded-xl transition"
                >
                  View Summary
                </button>

                <Link
                  to={`/menu?table=${placedDetails.table}`}
                  className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold text-base py-3 rounded-xl transition"
                >
                  Add More
                </Link>
              </div>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-lg text-gray-600 mb-2">Cart empty</p>
            <Link
              to={`/menu${table ? `?table=${table}` : ""}`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-6 py-3 rounded-xl transition"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-3 mt-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl shadow-sm flex gap-3 p-3 items-center hover:shadow-md transition-shadow"
                >
                  {/* Small Image */}
                  <div className="w-16 h-16 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">
                        🍽️
                      </div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-800 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600">₹{item.price.toFixed(2)}</p>
                  </div>

                  {/* Compact Quantity Controls */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.qty - 1)}
                        className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center text-lg font-bold text-gray-700 hover:bg-gray-200 transition"
                      >
                        −
                      </button>
                      <span className="text-base font-bold w-8 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        className="w-7 h-7 rounded-full bg-white shadow flex items-center justify-center text-lg font-bold text-gray-700 hover:bg-gray-200 transition"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 text-xs font-medium hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="text-base font-bold text-gray-800">
                      ₹{(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Special Instructions */}
            <div className="mt-6">
              <h3 className="text-base font-semibold mb-2">
                Notes (optional)
              </h3>
              <textarea
                placeholder="e.g. No onions, extra spicy..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 resize-none"
                rows="3"
              />
            </div>

            {/* Compact Warning */}
            {!table && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-center">
                <p className="text-red-700 text-sm font-medium">
                  Enter table number to order
                </p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Compact Sticky Bottom Bar */}
      {cart.length > 0 && !showSuccess && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 shadow-lg px-4 py-3">
          <div className="max-w-md mx-auto w-full flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-extrabold text-gray-800">
                ₹{totalAmount.toFixed(2)}
              </p>
            </div>
            <button
              onClick={placeOrder}
              disabled={!table}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold text-base px-6 py-3 rounded-xl transition"
            >
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}