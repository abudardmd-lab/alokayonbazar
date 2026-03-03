import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  Tags,
  Truck,
  CreditCard,
  BarChart3,
  Ticket,
  Bell,
  Globe,
  Menu,
  X,
  MessageSquare
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export const AdminSidebar: React.FC = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const allMenuItems = [
    { path: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["admin", "moderator", "seller"] },
    { path: "/admin/products", icon: Package, label: "Products", roles: ["admin", "moderator", "seller"] },
    { path: "/admin/categories", icon: Tags, label: "Categories", roles: ["admin", "moderator"] },
    { path: "/admin/orders", icon: ShoppingBag, label: "Orders", roles: ["admin", "moderator", "seller"] },
    { path: "/admin/customers", icon: Users, label: "Customers", roles: ["admin", "moderator"] },
    { path: "/admin/sellers", icon: Users, label: "Sellers", roles: ["admin", "moderator"] },
    { path: "/admin/messages", icon: MessageSquare, label: "Messages", roles: ["admin", "moderator"] },
    { path: "/admin/payments", icon: CreditCard, label: "Payments", roles: ["admin"] },
    { path: "/admin/shipping", icon: Truck, label: "Shipping", roles: ["admin"] },
    { path: "/admin/coupons", icon: Ticket, label: "Coupons", roles: ["admin", "moderator"] },
    { path: "/admin/notifications", icon: Bell, label: "Notifications", roles: ["admin", "moderator"] },
    { path: "/admin/reports", icon: BarChart3, label: "Reports", roles: ["admin", "moderator", "seller"] },
    { path: "/admin/ui-config", icon: LayoutDashboard, label: "UI Config", roles: ["admin", "moderator"] },
    { path: "/admin/settings", icon: Settings, label: "Settings", roles: ["admin", "moderator"] },
  ];

  const menuItems = allMenuItems.filter(item => item.roles.includes(user?.role || "user"));

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between sticky top-0 z-50">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            {user?.role?.charAt(0).toUpperCase() || "A"}
          </div>
          {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Admin"}
        </h2>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col z-50
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-800 hidden md:block">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              {user?.role?.charAt(0).toUpperCase() || "A"}
            </div>
            {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Admin"}
          </h2>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
          <div className="px-3 mb-4">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all border border-slate-700/50"
            >
              <Globe className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-sm">Go to Website</span>
            </Link>
          </div>
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? "bg-orange-500 text-white"
                      : "hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};
