import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Grid, ShoppingCart, User } from "lucide-react";
import { useCart } from "../context/CartContext";

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/categories", icon: Grid, label: "Categories" },
    { path: "/cart", icon: ShoppingCart, label: "Cart", badge: totalItems },
    { path: "/dashboard", icon: User, label: "Account" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-slate-200 z-50 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
              isActive(item.path) ? "text-orange-500 scale-110" : "text-slate-400"
            }`}
          >
            <div className="relative">
              <item.icon className={`w-5 h-5 ${isActive(item.path) ? "fill-orange-50" : ""}`} />
              {item.badge ? (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full min-w-[16px] text-center shadow-lg shadow-orange-600/20">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <span className="text-[9px] font-bold mt-1 uppercase tracking-tighter">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};
