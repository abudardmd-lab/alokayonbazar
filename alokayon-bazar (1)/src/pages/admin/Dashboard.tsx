import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Trash2, Edit, Package, ShoppingBag, Users, DollarSign, Settings as SettingsIcon, Truck, CreditCard } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { useAuth } from "../../context/AuthContext";
import { useOrder } from "../../context/OrderContext";
import { Button } from "../../components/ui/Button";
import { Shipping } from "./Shipping";
import { Payments } from "./Payments";

export const AdminDashboard: React.FC = () => {
  const { products, deleteProduct } = useProducts();
  const { allUsers, deleteUser } = useAuth();
  const { orders, updateOrderStatus, totalRevenue } = useOrder();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "users" | "settings">("products");
  const [settingsTab, setSettingsTab] = useState<"shipping" | "payments">("shipping");

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-600 mt-1">Manage your store, orders, and users</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center gap-2">
              <div className="p-1 bg-green-100 rounded-full text-green-600">
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase">Total Revenue</p>
                <p className="text-lg font-bold text-slate-900">${(totalRevenue || 0).toFixed(2)}</p>
              </div>
            </div>
            <Link to="/admin/add-product">
              <Button className="rounded-full bg-orange-500 hover:bg-orange-600">
                <Plus className="w-5 h-5 mr-2" /> Add Product
              </Button>
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white p-1 rounded-xl border border-slate-200 mb-8 w-fit overflow-x-auto">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === "products"
                ? "bg-slate-100 text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4" /> Products
            </div>
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === "orders"
                ? "bg-slate-100 text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" /> Orders
            </div>
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === "users"
                ? "bg-slate-100 text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" /> Users
            </div>
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === "settings"
                ? "bg-slate-100 text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <div className="flex items-center gap-2">
              <SettingsIcon className="w-4 h-4" /> Settings
            </div>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[400px]">
          {/* Products Tab */}
          {activeTab === "products" && (
            <>
              {products.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Package className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No Products Found</h3>
                  <p className="text-slate-500 mb-6">Start by adding your first product to the inventory.</p>
                  <Link to="/admin/add-product">
                    <Button variant="outline">Add Product</Button>
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Product</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Category</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Price</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-12 h-12 rounded-lg object-cover bg-slate-100"
                              />
                              <div>
                                <p className="font-medium text-slate-900">{product.name}</p>
                                <p className="text-xs text-slate-500 truncate max-w-[200px]">
                                  {product.description}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            <span className="px-2 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">
                            ${(product.price || 0).toFixed(2)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-blue-500"
                                onClick={() => alert("Edit feature coming soon!")}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-red-500"
                                onClick={() => {
                                  if (window.confirm("Are you sure you want to delete this product?")) {
                                    deleteProduct(product.id);
                                  }
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <>
              {orders.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No Orders Yet</h3>
                  <p className="text-slate-500">Orders will appear here once customers make purchases.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Order ID</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Customer</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Date</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Total</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-mono text-slate-500">
                            #{order.id.slice(-6)}
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-slate-900">{order.shippingAddress.fullName}</p>
                            <div className="flex flex-col gap-0.5">
                              <p className="text-xs text-slate-500">{order.items.length} items</p>
                              {order.deliveryTimeSlot && (
                                <p className="text-[10px] text-orange-600 font-medium bg-orange-50 px-1.5 py-0.5 rounded w-fit">
                                  Slot: {order.deliveryTimeSlot}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-slate-900">
                            ${(order.total || 0).toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                order.status === "delivered"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "shipped"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              {order.status !== "delivered" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const nextStatus =
                                      order.status === "pending"
                                        ? "processing"
                                        : order.status === "processing"
                                        ? "shipped"
                                        : "delivered";
                                    updateOrderStatus(order.id, nextStatus);
                                  }}
                                >
                                  Advance Status
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <>
              {allUsers.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-slate-500">No users found.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">User</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Role</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900">Joined</th>
                        <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold">
                                {u.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-medium text-slate-900">{u.name}</p>
                                <p className="text-xs text-slate-500">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                u.role === "admin"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {u.role.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            {u.joinedDate ? new Date(u.joinedDate).toLocaleDateString() : "N/A"}
                          </td>
                          <td className="px-6 py-4 text-right">
                            {u.role !== "admin" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-red-500"
                                onClick={() => {
                                  if (window.confirm(`Are you sure you want to delete user ${u.name}?`)) {
                                    deleteUser(u.id);
                                  }
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="p-6">
              <div className="flex gap-4 mb-6 border-b border-slate-100 pb-4">
                <button
                  onClick={() => setSettingsTab("shipping")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    settingsTab === "shipping"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <Truck className="w-4 h-4" /> Shipping
                </button>
                <button
                  onClick={() => setSettingsTab("payments")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    settingsTab === "payments"
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Payments
                </button>
              </div>
              
              {settingsTab === "shipping" ? <Shipping /> : <Payments />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
