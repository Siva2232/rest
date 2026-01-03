import { useOrders } from "../context/OrderContext";
import { useNavigate, Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { format } from "date-fns";

export default function OrderSummary() {
  const { orders } = useOrders();
  const lastOrderId = localStorage.getItem("lastOrderId");
  const navigate = useNavigate();

  const order = orders.find((o) => o.id === lastOrderId);

  const totalAmount = order?.items?.reduce(
    (sum, i) => sum + (i.price || 0) * (i.qty || 1),
    0
  ) || 0;

  const orderTime = order?.createdAt
    ? format(new Date(order.createdAt), "h:mm a • d MMM yyyy")
    : "";

  if (!order || !order.items || order.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">📋</div>
          <p className="text-lg text-gray-600 mb-2">No active order</p>
          <p className="text-sm text-gray-500 mb-6">
            Place an order to see the summary here
          </p>
          <Link
            to="/menu"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-6 py-3 rounded-xl transition"
          >
            Go to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Compact Header */}
      <header className="sticky top-0 bg-white shadow-sm z-10 px-4 py-3">
        <div className="max-w-md mx-auto w-full flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:underline"
          >
            ← Back
          </button>
          <h1 className="text-lg font-bold">Order Summary</h1>
          <div className="w-8" /> {/* Spacer */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pb-24 max-w-md mx-auto w-full">
        <div className="mt-4 bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Order Info Card */}
          <div className="p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-sm opacity-90">Order ID</p>
                <p className="text-lg font-bold">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Table</p>
                <p className="text-2xl font-extrabold">#{order.table}</p>
              </div>
            </div>
            <p className="text-sm opacity-90 mt-3">{orderTime}</p>
          </div>

          {/* Status */}
          <div className="px-4 py-3 flex justify-between items-center bg-gray-50">
            <span className="text-sm font-medium text-gray-700">Status</span>
            <StatusBadge status={order.status} />
          </div>

          {/* Items List */}
          <div className="p-4 space-y-3">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 items-center bg-gray-50 rounded-xl p-3"
              >
                {/* Small Image */}
                <div className="w-14 h-14 rounded-lg bg-gray-200 flex-shrink-0 overflow-hidden">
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

                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-base">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.qty} × ₹{item.price.toFixed(2)}
                  </p>
                </div>

                <p className="font-bold text-gray-800">
                  ₹{(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-700">Total</span>
              <span className="text-2xl font-extrabold text-gray-800">
                ₹{totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Notes (if any) */}
          {order.notes && (
            <div className="px-4 py-3 bg-amber-50 border-t border-amber-200">
              <p className="text-sm font-medium text-amber-800 mb-1">
                Special Instructions
              </p>
              <p className="text-sm text-amber-900 italic">"{order.notes}"</p>
            </div>
          )}
        </div>

        {/* Live Update Note */}
        <p className="text-center text-xs text-gray-500 mt-4">
          Status updates automatically from the kitchen
        </p>
      </main>

      {/* Bottom Action Bar (optional - for ordering more) */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 shadow-lg px-4 py-3">
        <div className="max-w-md mx-auto w-full">
          <Link
            to={`/menu?table=${order.table}`}
            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-base py-3 rounded-xl transition"
          >
            Order More Items
          </Link>
        </div>
      </div>
    </div>
  );
}