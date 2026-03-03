import React from "react";
import { ShoppingBag, Clock, CheckCircle, Heart, ArrowRight, Package } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useOrder } from "../../context/OrderContext";
import { useCart } from "../../context/CartContext";
import { Button } from "../../components/ui/Button";
import { Link } from "react-router-dom";

interface UserDashboardHomeProps {
  setActiveTab: (tab: "overview" | "orders" | "wishlist" | "profile") => void;
}

export const UserDashboardHome: React.FC<UserDashboardHomeProps> = ({ setActiveTab }) => {
  const { user } = useAuth();
  const { getOrdersByUser } = useOrder();
  const { cartItems } = useCart(); // Assuming wishlist is not yet implemented in context, using cart as placeholder or just 0
  
  const myOrders = getOrdersByUser(user?.id || "");
  const pendingOrders = myOrders.filter(o => o.status === "pending" || o.status === "processing").length;
  const deliveredOrders = myOrders.filter(o => o.status === "delivered").length;
  const recentOrders = myOrders.slice(0, 3);

  const StatCard = ({ title, value, icon: Icon, color, onClick }: any) => (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className={`p-4 rounded-full ${color} bg-opacity-10 text-${color.split("-")[1]}-600`}>
        <Icon className={`w-8 h-8 text-${color.replace("bg-", "").replace("-100", "")}-600`} />
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Hello, {user?.name}!</h2>
        <p className="text-slate-600">Here's what's happening with your account today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Orders" 
          value={myOrders.length} 
          icon={ShoppingBag} 
          color="bg-blue-100"
          onClick={() => setActiveTab("orders")}
        />
        <StatCard 
          title="Pending" 
          value={pendingOrders} 
          icon={Clock} 
          color="bg-orange-100"
          onClick={() => setActiveTab("orders")}
        />
        <StatCard 
          title="Delivered" 
          value={deliveredOrders} 
          icon={CheckCircle} 
          color="bg-green-100"
          onClick={() => setActiveTab("orders")}
        />
        <StatCard 
          title="Wishlist" 
          value={0} // Placeholder
          icon={Heart} 
          color="bg-red-100"
          onClick={() => setActiveTab("wishlist")}
        />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
          <Button variant="ghost" size="sm" onClick={() => setActiveTab("orders")}>
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Package className="w-6 h-6 text-slate-500" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Order #{order.id.slice(-6)}</p>
                    <p className="text-xs text-slate-500">{new Date(order.date).toLocaleDateString()} • {order.items.length} Items</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">${(order.total || 0).toFixed(2)}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                    order.status === "delivered" ? "bg-green-100 text-green-700" :
                    order.status === "cancelled" ? "bg-red-100 text-red-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <ShoppingBag className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p>No recent orders found</p>
            <Link to="/#products" className="text-orange-600 text-sm font-medium hover:underline mt-2 inline-block">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
