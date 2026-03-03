import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useProducts } from "../../context/ProductContext";
import { useOrder } from "../../context/OrderContext";
import { Package, DollarSign, ShoppingBag, Clock } from "lucide-react";

export const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { products } = useProducts();
  const { orders } = useOrder();

  if (!user || user.role !== "seller") {
    return <div>Access Denied</div>;
  }

  const sellerProducts = products.filter(p => p.sellerId === user.id);
  const sellerOrders = orders.filter(o => o.items.some(item => item.sellerId === user.id));

  const totalSales = sellerOrders.reduce((sum, order) => {
    const sellerItems = order.items.filter(item => item.sellerId === user.id);
    const orderTotal = sellerItems.reduce((itemSum, item) => itemSum + (item.price * item.quantity), 0);
    return sum + orderTotal;
  }, 0);

  // Seller gets 70% profit
  const totalProfit = totalSales * 0.7;

  const pendingOrders = sellerOrders.filter(o => o.status === "pending").length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Seller Dashboard</h1>
      <p className="text-slate-500">Welcome back, {user.name}!</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-green-100 text-green-600 shrink-0">
            <DollarSign className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Your Profit (70%)</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">৳{totalProfit.toFixed(2)}</h3>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-blue-100 text-blue-600 shrink-0">
            <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Sales</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">৳{totalSales.toFixed(2)}</h3>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-indigo-100 text-indigo-600 shrink-0">
            <Package className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Your Products</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{sellerProducts.length}</h3>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-orange-100 text-orange-600 shrink-0">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Pending Orders</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{pendingOrders}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};
