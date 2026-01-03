export default function CartItem({ item, onRemove }) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl border">
      <div>
        <h4 className="font-medium">{item.name}</h4>
        <p className="text-sm text-gray-500">
          ₹{item.price} × {item.qty}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-semibold">
          ₹{item.price * item.qty}
        </span>

        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 hover:text-red-600 text-sm"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
