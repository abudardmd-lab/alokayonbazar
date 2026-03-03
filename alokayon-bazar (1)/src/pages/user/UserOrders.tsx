import React, { useState } from "react";
import { Package, ChevronDown, ChevronUp, XCircle, RefreshCw, Eye } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useOrder } from "../../context/OrderContext";
import { Button } from "../../components/ui/Button";
import { motion, AnimatePresence } from "motion/react";

export const UserOrders: React.FC = () => {
  const { user } = useAuth();
  const { getOrdersByUser, cancelOrder, returnOrder } = useOrder();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "completed" | "cancelled">("all");
  const [returnModal, setReturnModal] = useState<{ isOpen: boolean; orderId: string; type: "cancel" | "return" } | null>(null);
  const [reason, setReason] = useState("");

  const orders = getOrdersByUser(user?.id || "");

  const filteredOrders = orders.filter(order => {
    if (filter === "all") return true;
    if (filter === "active") return ["pending", "processing", "shipped"].includes(order.status);
    if (filter === "completed") return ["delivered", "returned"].includes(order.status);
    if (filter === "cancelled") return order.status === "cancelled";
    return true;
  });

  const handleAction = () => {
    if (!returnModal) return;
    
    if (returnModal.type === "cancel") {
      cancelOrder(returnModal.orderId, reason);
    } else {
      returnOrder(returnModal.orderId, reason);
    }
    setReturnModal(null);
    setReason("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "processing": return "bg-blue-100 text-blue-700";
      case "shipped": return "bg-purple-100 text-purple-700";
      case "delivered": return "bg-green-100 text-green-700";
      case "cancelled": return "bg-red-100 text-red-700";
      case "returned": return "bg-orange-100 text-orange-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900">My Orders</h2>
        
        <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200 overflow-x-auto max-w-full">
          {["all", "active", "completed", "cancelled"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium capitalize whitespace-nowrap ${
                filter === f ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <Package className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Order #{order.id.slice(-6)}</h3>
                      <p className="text-sm text-slate-500">
                        Placed on {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    <span className="font-bold text-slate-900 text-lg">
                      ${(order.total || 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  >
                    {expandedOrder === order.id ? "Hide Details" : "View Details"}
                    {expandedOrder === order.id ? <ChevronUp className="w-4 h-4 ml-2" /> : <ChevronDown className="w-4 h-4 ml-2" />}
                  </Button>
                  
                  {/* Action Buttons */}
                  {(order.status === "pending" || order.status === "processing") && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-red-600 hover:bg-red-50"
                      onClick={() => setReturnModal({ isOpen: true, orderId: order.id, type: "cancel" })}
                    >
                      <XCircle className="w-4 h-4 mr-2" /> Cancel Order
                    </Button>
                  )}
                  
                  {order.status === "delivered" && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-orange-600 hover:bg-orange-50"
                      onClick={() => setReturnModal({ isOpen: true, orderId: order.id, type: "return" })}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" /> Return / Exchange
                    </Button>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {expandedOrder === order.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-slate-100 bg-slate-50/50"
                  >
                    <div className="p-6 space-y-6">
                      {/* Order Timeline (Simplified) */}
                      <div className="flex items-center justify-between text-sm text-slate-500 mb-6 px-4">
                        <div className={`flex flex-col items-center ${["pending", "processing", "shipped", "delivered"].includes(order.status) ? "text-green-600" : ""}`}>
                          <div className="w-3 h-3 rounded-full bg-current mb-2" />
                          Pending
                        </div>
                        <div className="h-0.5 w-full bg-slate-200 mx-2" />
                        <div className={`flex flex-col items-center ${["processing", "shipped", "delivered"].includes(order.status) ? "text-green-600" : ""}`}>
                          <div className="w-3 h-3 rounded-full bg-current mb-2" />
                          Processing
                        </div>
                        <div className="h-0.5 w-full bg-slate-200 mx-2" />
                        <div className={`flex flex-col items-center ${["shipped", "delivered"].includes(order.status) ? "text-green-600" : ""}`}>
                          <div className="w-3 h-3 rounded-full bg-current mb-2" />
                          Shipped
                        </div>
                        <div className="h-0.5 w-full bg-slate-200 mx-2" />
                        <div className={`flex flex-col items-center ${order.status === "delivered" ? "text-green-600" : ""}`}>
                          <div className="w-3 h-3 rounded-full bg-current mb-2" />
                          Delivered
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-4">
                        <h4 className="font-bold text-slate-900">Items</h4>
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-4 bg-white p-3 rounded-lg border border-slate-100">
                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md object-cover" />
                            <div className="flex-1">
                              <p className="font-medium text-slate-900">{item.name}</p>
                              <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-bold text-slate-900">${((item.price || 0) * (item.quantity || 0)).toFixed(2)}</p>
                          </div>
                        ))}
                      </div>

                      {/* Shipping & Payment Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-bold text-slate-900 mb-2">Shipping Address</h4>
                          <div className="text-sm text-slate-600 bg-white p-4 rounded-lg border border-slate-100">
                            <p className="font-bold text-slate-900">{order.shippingAddress.fullName}</p>
                            <p>{order.shippingAddress.address}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                            <p>{order.shippingAddress.phone}</p>
                            {order.deliveryTimeSlot && (
                              <p className="mt-2 pt-2 border-t border-slate-100 italic text-slate-500">
                                Preferred Delivery: {order.deliveryTimeSlot}
                              </p>
                            )}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 mb-2">Payment Info</h4>
                          <div className="text-sm text-slate-600 bg-white p-4 rounded-lg border border-slate-100">
                            <p className="flex justify-between">
                              <span>Method:</span>
                              <span className="font-medium uppercase">{order.paymentMethod}</span>
                            </p>
                            <p className="flex justify-between mt-1">
                              <span>Status:</span>
                              <span className={`font-medium capitalize ${order.paymentStatus === "paid" ? "text-green-600" : "text-orange-600"}`}>
                                {order.paymentStatus}
                              </span>
                            </p>
                            <p className="flex justify-between mt-1 pt-1 border-t border-slate-100 font-bold text-slate-900">
                              <span>Total:</span>
                              <span>${(order.total || 0).toFixed(2)}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      {order.returnReason && (
                        <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 text-sm">
                          <span className="font-bold text-orange-800">Return/Cancel Reason:</span> {order.returnReason}
                          <div className="mt-1 font-medium text-orange-700 capitalize">Status: {order.returnStatus || "Pending Review"}</div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
            <Package className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p className="text-slate-500">No orders found matching your filter.</p>
          </div>
        )}
      </div>

      {/* Return/Cancel Modal */}
      {returnModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              {returnModal.type === "cancel" ? "Cancel Order" : "Return / Exchange Order"}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Please provide a reason for {returnModal.type === "cancel" ? "cancelling" : "returning"} this order.
            </p>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none mb-4"
              rows={4}
              placeholder="Enter reason here..."
            />
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setReturnModal(null)}>
                Close
              </Button>
              <Button 
                onClick={handleAction} 
                disabled={!reason.trim()}
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                Confirm {returnModal.type === "cancel" ? "Cancel" : "Return"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
