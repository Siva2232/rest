export default function ProductCard({ product, onAdd }) {
  const {
    name,
    description,
    price,
    image,
    available = true,
    isVegetarian,
    bestseller,
    rating, // e.g. 4.2
  } = product;

  return (
    <div className="group relative rounded-3xl overflow-hidden shadow-xl bg-white transition-all duration-300 hover:shadow-2xl">
      <div className="relative aspect-[4/5] sm:aspect-[3/4]"> {/* Responsive aspect for better mobile grid */}
        {/* Image with grayscale if unavailable */}
        <img
          src={image || "https://via.placeholder.com/600x800?text=Delicious+Dish"}
          alt={name}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            !available ? "grayscale" : ""
          }`}
        />

        {/* Bestseller badge */}
        {bestseller && (
          <div className="absolute top-4 left-4 bg-amber-400 text-black text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
            Bestseller
          </div>
        )}

        {/* Rating badge */}
        {rating && (
          <div className="absolute top-4 right-4 bg-green-600 text-white text-sm font-bold px-3 py-2 rounded-full flex items-center gap-1 shadow-lg">
            {rating}
            <span className="text-lg">⭐</span>
          </div>
        )}

        {/* Sold Out overlay */}
        {!available && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10">
            <span className="text-white text-3xl font-extrabold bg-red-600/90 px-8 py-4 rounded-full">
              Sold Out
            </span>
          </div>
        )}

        {/* Bottom gradient overlay with details */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 pt-16">
          <div className="flex items-start gap-4">
            {/* Veg / Non-Veg indicator (standard Indian food app style) */}
            {isVegetarian !== undefined && (
              <div
                className={`flex-shrink-0 w-7 h-7 border-2 rounded-sm flex items-center justify-center ${
                  isVegetarian ? "border-green-600" : "border-red-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-sm ${
                    isVegetarian ? "bg-green-600" : "bg-red-700"
                  }`}
                />
              </div>
            )}

            <div className="flex-1">
              <h3 className="text-2xl font-extrabold text-white leading-tight">
                {name}
              </h3>
              {description && (
                <p className="text-white/85 text-sm mt-2 line-clamp-3">
                  {description}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-3xl font-extrabold text-white">
              ₹{price}
            </span>
          </div>
        </div>

        {/* Floating Add button (only if available) */}
        {available && (
          <div className="absolute bottom-6 right-6">
            <button
              onClick={onAdd}
              className="bg-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-4xl font-thin text-green-600 hover:scale-115 hover:shadow-3xl transition-all duration-300"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}