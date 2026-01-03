import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Utensils, ShoppingCart, Receipt } from "lucide-react";

export default function Navbar({ title }) {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { path: "/menu", label: "Menu", icon: Utensils },
    { path: "/cart", label: "Cart", icon: ShoppingCart },
    { path: "/order-summary", label: "Order", icon: Receipt },
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  // Desktop button style
  const desktopBtnClass = (active) =>
    `relative flex items-center gap-2.5 px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 shadow-sm overflow-hidden ${
      active
        ? "text-white"
        : "text-gray-800 bg-white/70 hover:bg-white/90"
    }`;

  // Mobile button style
  const mobileBtnClass = (active) =>
    `relative flex flex-col items-center gap-1.5 py-4 px-3 flex-1 justify-center text-xs font-medium transition-all duration-200 ${
      active ? "text-blue-600" : "text-gray-600"
    }`;

  return (
    <>
      {/* Desktop/Tablet Top Navbar - Includes Title */}
      <nav className="hidden sm:block sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">
            {title || "QR Restaurant"}
          </h1>

          <div className="flex items-center gap-4">
            {links.map((link) => {
              const active = isActive(link.path);
              return (
                <motion.button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={desktopBtnClass(active)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <link.icon size={18} />
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="desktopActiveBg"
                      className="absolute inset-0 bg-blue-600 -z-10 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile: Thin Sticky Top Bar with Restaurant Title ONLY */}
      <div className="sm:hidden sticky top-0 z-40 bg-white/90 backdrop-blur-xl px-4 py-3 flex items-center justify-center border-b border-gray-200 shadow-sm">
        <h1 className="text-lg font-bold text-gray-900 text-center">
          {title || "QR Restaurant"}
        </h1>
      </div>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav className="sm:hidden fixed inset-x-0 bottom-0 z-50 bg-white/95 backdrop-blur-2xl border-t border-gray-200 shadow-2xl">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-stretch justify-around h-20">
            {links.map((link) => {
              const active = isActive(link.path);
              return (
                <motion.button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={mobileBtnClass(active)}
                  whileTap={{ scale: 0.92 }}
                >
                  <link.icon
                    size={26}
                    strokeWidth={active ? 2.8 : 2}
                  />
                  <span>{link.label}</span>
                  {active && (
                    <motion.div
                      layoutId="mobileActiveDot"
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-600 rounded-full"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
        <div className="h-[env(safe-area-inset-bottom)] bg-white/95" />
      </nav>
    </>
  );
}