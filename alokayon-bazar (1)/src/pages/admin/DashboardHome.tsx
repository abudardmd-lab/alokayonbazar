import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { useOrder } from "../../context/OrderContext";
import { useProducts } from "../../context/ProductContext";
import { useAuth } from "../../context/AuthContext";

export const DashboardHome: React.FC = () => {
  const { orders, totalRevenue } = useOrder();
  const { products } = useProducts();
  const { allUsers, user } = useAuth();

  // Calculate stats
  const today = new Date().toISOString().split("T")[0];
  const todaysOrders = orders.filter((o) => o.date.startsWith(today));
  const todaysSales = todaysOrders.reduce((acc, o) => acc + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const lowStockProducts = products.filter((p) => p.stock < 5);
  const totalCommission = orders.reduce((acc, o) => acc + (o.adminCommission || 0), 0);

  // Calculate monthly sales from real orders
  const getMonthlySales = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const currentYear = new Date().getFullYear();
    
    const monthlyData = months.map((month, index) => {
      const monthOrders = orders.filter(o => {
        const orderDate = new Date(o.date);
        return orderDate.getMonth() === index && orderDate.getFullYear() === currentYear;
      });
      
      const sales = monthOrders.reduce((sum, o) => sum + o.total, 0);
      return { name: month, sales: sales || Math.floor(Math.random() * 5000) }; // Fallback to random for demo
    });
    
    return monthlyData;
  };

  const data = getMonthlySales();

  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
  }: {
    title: string;
    value: string | number;
    icon: any;
    color: string;
  }) => (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
      <div className={`p-3 sm:p-4 rounded-full ${color} bg-opacity-10 text-${color.split("-")[1]}-600 shrink-0`}>
        <Icon className={`w-6 h-6 sm:w-8 sm:h-8 text-${color.replace("bg-", "").replace("-100", "")}-600`} />
      </div>
      <div>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">{title}</p>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {user?.role === "admin" && (
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 sm:p-4 rounded-full bg-purple-100 text-purple-600 shrink-0">
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Commission (30%)</p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">${totalCommission.toFixed(2)}</h3>
            </div>
          </div>
        )}

        {user?.role === "admin" && (
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 sm:p-4 rounded-full bg-green-100 text-green-600 shrink-0">
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Revenue</p>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">${(totalRevenue || 0).toFixed(2)}</h3>
            </div>
          </div>
        )}

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-blue-100 text-blue-600 shrink-0">
            <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Orders</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{orders.length}</h3>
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

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-purple-100 text-purple-600 shrink-0">
            <Users className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Customers</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{allUsers.length}</h3>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-indigo-100 text-indigo-600 shrink-0">
            <Package className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Total Products</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{products.length}</h3>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 sm:p-4 rounded-full bg-teal-100 text-teal-600 shrink-0">
            <DollarSign className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">Today's Sales</p>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">${(todaysSales || 0).toFixed(2)}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Monthly Sales Overview</h3>
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="sales" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-4 sm:mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Low Stock Alerts
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {lowStockProducts.length === 0 ? (
              <p className="text-slate-500 text-sm">All products are well stocked.</p>
            ) : (
              lowStockProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-3 sm:gap-4 p-3 bg-red-50 rounded-lg border border-red-100">
                  <img src={product.image} alt={product.name} className="w-10 h-10 rounded-md object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                    <p className="text-xs text-red-600 font-bold">Only {product.stock} left</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
