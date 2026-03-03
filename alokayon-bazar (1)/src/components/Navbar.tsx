import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ShoppingCart, Menu, X, LogOut, User as UserIcon, LayoutDashboard, Search, Bell, ChevronDown, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { useProducts } from "../context/ProductContext";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "motion/react";

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { notifications, unreadCount, markAsRead, clearNotifications } = useNotifications();
  const { categories, products } = useProducts();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const notificationRef = React.useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchSuggestions = products
    .filter((p) => {
      if (!searchQuery.trim()) return false;
      const query = searchQuery.toLowerCase();
      return (
        (p.name?.toLowerCase() || "").includes(query) ||
        (p.category?.toLowerCase() || "").includes(query)
      );
    })
    .slice(0, 5);

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}#products`);
    } else {
      navigate("/");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
            <span className="hidden sm:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              Alokayon Bazar
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden md:block relative">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-slate-50"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
            </form>
            
            {/* Search Suggestions Dropdown */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50"
                >
                  {searchSuggestions.length > 0 ? (
                    <div className="py-2">
                      {searchSuggestions.map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.id}`}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-orange-50 transition-colors"
                          onClick={() => {
                            setIsSearchFocused(false);
                            setSearchQuery("");
                          }}
                        >
                          <img src={product.image} alt={product.name} className="w-10 h-10 rounded-md object-cover bg-slate-100" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                            <p className="text-xs text-slate-500 truncate">{product.category}</p>
                          </div>
                          <span className="text-sm font-bold text-orange-600">
                            ৳{product.discountPrice || product.price}
                          </span>
                        </Link>
                      ))}
                      <div className="border-t border-slate-100 mt-2 pt-2 px-4">
                        <button
                          onClick={handleSearch}
                          className="text-sm font-bold text-orange-600 hover:text-orange-700 w-full text-center py-1"
                        >
                          View all results for "{searchQuery}"
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 text-center text-slate-500 text-sm">
                      No products found for "{searchQuery}"
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 shrink-0">
            <Link
              to="/"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Home
            </Link>
            
            {/* Categories Dropdown */}
            <div className="relative group">
              <Link
                to="/categories"
                className="text-slate-600 hover:text-orange-500 font-medium transition-colors flex items-center gap-1"
              >
                Categories <ChevronDown className="w-4 h-4" />
              </Link>
              <div className="absolute top-full left-0 w-64 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-2">
                  {categories.map((category, idx) => (
                    <Link
                      key={`${category.id}-${idx}`}
                      to={`/?category=${encodeURIComponent(category.name || "")}`}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-2 pt-2">
                    <Link
                      to="/categories"
                      className="block px-4 py-2 text-sm font-bold text-orange-600 hover:bg-orange-50 transition-colors"
                    >
                      View All Categories
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/#products"
              className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
            >
              Shop
            </Link>
            {user?.role !== "seller" && user?.role !== "admin" && (
              <Link
                to="/become-seller"
                className="text-slate-600 hover:text-orange-500 font-medium transition-colors"
              >
                Become a Seller
              </Link>
            )}
            {isAuthenticated && user?.role === "admin" && (
              <Link
                to="/admin/dashboard"
                className="text-slate-600 hover:text-orange-500 font-medium transition-colors flex items-center gap-1"
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 shrink-0">
            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full hover:bg-slate-100 transition-colors relative"
              >
                <Bell className="w-6 h-6 text-slate-700" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Notifications</h3>
                      {notifications.length > 0 && (
                        <button onClick={clearNotifications} className="text-xs text-red-500 hover:text-red-600">
                          Clear all
                        </button>
                      )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-slate-500 text-sm">
                          No notifications yet
                        </div>
                      ) : (
                        notifications.map((notif, idx) => (
                          <div
                            key={`${notif.id}-${idx}`}
                            className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!notif.read ? "bg-orange-50" : ""}`}
                            onClick={() => {
                              markAsRead(notif.id);
                              setShowNotifications(false);
                            }}
                          >
                            <h4 className="font-medium text-slate-900 text-sm">{notif.title}</h4>
                            <p className="text-slate-500 text-xs mt-1">{notif.message}</p>
                            <span className="text-xs text-slate-400 mt-2 block">
                              {new Date(notif.date).toLocaleDateString()}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/cart" className="relative group">
              <div className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                <ShoppingCart className="w-6 h-6 text-slate-700 group-hover:text-orange-500 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
            </Link>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-4">
                <Link to={user?.role === "admin" || user?.role === "moderator" ? "/admin/dashboard" : user?.role === "seller" ? "/admin/seller-dashboard" : "/dashboard"} className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-orange-500 transition-colors">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden lg:inline">{user?.name}</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-slate-500 hover:text-red-500"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20">
                    Sign up
                  </Button>
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              <div className="mb-4 relative">
                <form onSubmit={(e) => { handleSearch(e); setIsMenuOpen(false); }} className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-slate-50"
                  />
                  <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                </form>
                
                {/* Mobile Search Suggestions Dropdown */}
                <AnimatePresence>
                  {isSearchFocused && searchQuery.trim() && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden z-50"
                    >
                      {searchSuggestions.length > 0 ? (
                        <div className="py-2">
                          {searchSuggestions.map((product) => (
                            <Link
                              key={product.id}
                              to={`/product/${product.id}`}
                              className="flex items-center gap-3 px-4 py-2 hover:bg-orange-50 transition-colors"
                              onClick={() => {
                                setIsSearchFocused(false);
                                setSearchQuery("");
                                setIsMenuOpen(false);
                              }}
                            >
                              <img src={product.image} alt={product.name} className="w-10 h-10 rounded-md object-cover bg-slate-100" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                                <p className="text-xs text-slate-500 truncate">{product.category}</p>
                              </div>
                            </Link>
                          ))}
                          <div className="border-t border-slate-100 mt-2 pt-2 px-4">
                            <button
                              onClick={(e) => { handleSearch(e); setIsMenuOpen(false); }}
                              className="text-sm font-bold text-orange-600 hover:text-orange-700 w-full text-center py-1"
                            >
                              View all results
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 text-center text-slate-500 text-sm">
                          No products found
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              <div>
                <button
                  onClick={() => setIsMobileCategoriesOpen(!isMobileCategoriesOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                >
                  Categories
                  {isMobileCategoriesOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                <AnimatePresence>
                  {isMobileCategoriesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4"
                    >
                      {categories.map((category, idx) => (
                        <Link
                          key={`${category.id}-${idx}`}
                          to={`/?category=${encodeURIComponent(category.name || "")}`}
                          className="block px-3 py-2 text-sm font-medium text-slate-600 hover:text-orange-500"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {category.name}
                        </Link>
                      ))}
                      <Link
                        to="/categories"
                        className="block px-3 py-2 text-sm font-bold text-orange-600 hover:text-orange-700"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        View All Categories
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/#products"
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              {user?.role !== "seller" && user?.role !== "admin" && (
                <Link
                  to="/become-seller"
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Become a Seller
                </Link>
              )}
              <Link
                to="/cart"
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Cart ({totalItems})
              </Link>
              
              {isAdmin && (
                <Link
                  to="/admin/dashboard"
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
              )}

              <div className="border-t border-slate-100 my-2 pt-2">
                {isAuthenticated ? (
                  <>
                    <Link 
                      to={user?.role === "admin" || user?.role === "moderator" ? "/admin/dashboard" : user?.role === "seller" ? "/admin/seller-dashboard" : "/dashboard"}
                      className="px-3 py-2 flex items-center gap-2 text-slate-700 font-medium hover:text-orange-500"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <UserIcon className="w-5 h-5" />
                      {user?.name}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-50"
                    >
                      Log out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2 px-3">
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full justify-center">
                        Log in
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full justify-center bg-orange-500 hover:bg-orange-600">
                        Sign up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
