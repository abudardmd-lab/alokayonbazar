import React, { useState } from "react";
import { Eye, Printer, X, MapPin, Phone, CreditCard, Calendar, Package, Trash2 } from "lucide-react";
import { useOrder, Order } from "../../context/OrderContext";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export const OrderList: React.FC = () => {
  const { orders, updateOrderStatus, deleteOrder, removeItemFromOrder } = useOrder();
  const { user } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const currentOrder = selectedOrder ? orders.find(o => o.id === selectedOrder.id) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "processing": return "bg-blue-100 text-blue-700";
      case "shipped": return "bg-purple-100 text-purple-700";
      case "delivered": return "bg-green-100 text-green-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  const handlePrint = (order: Order) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const itemsHtml = order.items.map(item => `
      <tr>
        <td style="padding: 8px 0;">${item.name} x ${item.quantity}</td>
        <td style="padding: 8px 0; text-align: right;">৳${((item.discountPrice || item.price) * item.quantity).toFixed(2)}</td>
      </tr>
    `).join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>Receipt - #${order.id.slice(-6)}</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; width: 80mm; margin: 0 auto; padding: 10px; color: #000; }
            .header { text-align: center; border-bottom: 1px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
            .details { font-size: 12px; margin-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; font-size: 12px; }
            .total { border-top: 1px dashed #000; margin-top: 10px; padding-top: 10px; font-weight: bold; }
            .footer { text-align: center; font-size: 10px; margin-top: 20px; border-top: 1px dashed #000; padding-top: 10px; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h2 style="margin: 0;">ALOKAYON BAZAR</h2>
            <p style="margin: 5px 0; font-size: 10px;">Your Trusted Online Shop</p>
          </div>
          <div class="details">
            <p>Order ID: #${order.id}</p>
            <p>Date: ${new Date(order.date).toLocaleString()}</p>
            <p>Customer: ${order.shippingAddress.fullName}</p>
            <p>Phone: ${order.shippingAddress.phone}</p>
          </div>
          <table>
            <thead>
              <tr style="border-bottom: 1px dashed #000;">
                <th style="text-align: left;">Item</th>
                <th style="text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div class="total">
            <div style="display: flex; justify-content: space-between;">
              <span>Subtotal:</span>
              <span>৳${order.subtotal.toFixed(2)}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Shipping:</span>
              <span>৳${order.shippingCost.toFixed(2)}</span>
            </div>
            ${order.discount > 0 ? `
              <div style="display: flex; justify-content: space-between;">
                <span>Discount:</span>
                <span>-৳${order.discount.toFixed(2)}</span>
              </div>
            ` : ""}
            <div style="display: flex; justify-content: space-between; font-size: 16px; margin-top: 5px;">
              <span>TOTAL:</span>
              <span>৳${order.total.toFixed(2)}</span>
            </div>
          </div>
          <div class="footer">
            <p>Thank you for shopping with us!</p>
            <p>Visit again: www.alokayonbazar.com</p>
          </div>
          <script>
            window.onload = () => {
              window.print();
              window.onafterprint = () => window.close();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const filteredOrders = user?.role === "seller" 
    ? orders.filter(order => order.items.some(item => item.sellerId === user.id))
    : orders;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Orders</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Order ID</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Customer</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Date</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Total</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Payment</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-mono text-slate-500">#{order.id.slice(-6)}</td>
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
                    ৳{(order.total || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium w-fit mb-1 ${
                        order.paymentStatus === "paid" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {order.paymentStatus?.toUpperCase() || "PAID"}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-none focus:ring-2 focus:ring-orange-500 cursor-pointer ${getStatusColor(order.status)}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      {(user?.role === "admin" || user?.role === "moderator") && (
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm("Are you sure you want to delete this order?")) {
                              deleteOrder(order.id);
                            }
                          }}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {currentOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between sticky top-0">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Order Details</h2>
                <p className="text-sm text-slate-500 font-mono">#{currentOrder.id}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Status & Date */}
              <div className="flex flex-wrap gap-4 justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-sm font-medium text-slate-700">
                    {new Date(currentOrder.date).toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(currentOrder.status)}`}>
                    {currentOrder.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    currentOrder.paymentStatus === "paid" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {currentOrder.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Info */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" /> Shipping Address
                  </h3>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm space-y-1">
                    <p className="font-bold text-slate-900">{currentOrder.shippingAddress.fullName}</p>
                    <p className="text-slate-600">{currentOrder.shippingAddress.address}</p>
                    <p className="text-slate-600">
                      {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.country}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-slate-600">
                      <Phone className="w-3 h-3" />
                      <span>{currentOrder.shippingAddress.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-orange-500" /> Payment Details
                  </h3>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Method</span>
                      <span className="font-medium text-slate-900 uppercase">{currentOrder.paymentMethod}</span>
                    </div>
                    {currentOrder.transactionId && (
                      <div className="flex justify-between">
                        <span className="text-slate-500">Transaction ID</span>
                        <span className="font-mono font-medium text-slate-900">{currentOrder.transactionId}</span>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 border-t border-slate-200">
                      <span className="font-bold text-slate-900">Total Amount</span>
                      <span className="font-bold text-slate-900">৳{currentOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Package className="w-4 h-4 text-orange-500" /> Order Items
                </h3>
                <div className="border border-slate-100 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-100">
                      <tr>
                        <th className="px-4 py-3 font-medium text-slate-700">Product</th>
                        <th className="px-4 py-3 font-medium text-slate-700 text-center">Qty</th>
                        <th className="px-4 py-3 font-medium text-slate-700 text-right">Price</th>
                        {(user?.role === "admin" || user?.role === "moderator") && (
                          <th className="px-4 py-3 font-medium text-slate-700 text-center">Action</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentOrder.items.map((item, idx) => (
                        <tr key={`${item.id}-${idx}`}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" />
                              <div>
                                <p className="font-medium text-slate-900 line-clamp-1">{item.name}</p>
                                {item.selectedVariation && (
                                  <p className="text-xs text-slate-500">
                                    {Object.values(item.selectedVariation).join(", ")}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-center text-slate-600">{item.quantity}</td>
                          <td className="px-4 py-3 text-right font-medium text-slate-900">
                            ৳{((item.discountPrice || item.price) * item.quantity).toFixed(2)}
                          </td>
                          {(user?.role === "admin" || user?.role === "moderator") && (
                            <td className="px-4 py-3 text-center">
                              <button 
                                onClick={() => {
                                  if (window.confirm("Remove this item from order?")) {
                                    removeItemFromOrder(currentOrder.id, idx);
                                  }
                                }}
                                className="p-1 text-red-500 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end gap-3 sticky bottom-0">
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                  Close
                </Button>
                <Button className="bg-slate-900 text-white" onClick={() => handlePrint(currentOrder)}>
                  <Printer className="w-4 h-4 mr-2" /> Print Receipt
                </Button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
};
