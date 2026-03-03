import React, { createContext, useContext, useState, useEffect } from "react";
import { CartItem } from "./CartContext";

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  discount: number;
  shippingCost: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    postalCode?: string;
    country: string;
  };
  paymentMethod: "cod" | "bkash" | "nagad" | "card";
  paymentStatus: "paid" | "pending" | "failed";
  transactionId?: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  deliveryTimeSlot?: string;
  returnStatus?: "pending" | "approved" | "rejected";
  returnReason?: string;
  date: string;
  couponCode?: string;
  userId?: string; // Optional for guest checkout
  adminCommission?: number;
  sellerEarnings?: number;
}

interface OrderContextType {
  orders: Order[];
  createOrder: (orderData: Omit<Order, "id" | "date">) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  updatePaymentStatus: (orderId: string, status: Order["paymentStatus"]) => void;
  getOrdersByUser: (userId: string) => Order[];
  totalRevenue: number;
  cancelOrder: (orderId: string, reason: string) => void;
  returnOrder: (orderId: string, reason: string) => void;
  updateReturnStatus: (orderId: string, status: "approved" | "rejected") => void;
  deleteOrder: (orderId: string) => void;
  removeItemFromOrder: (orderId: string, itemIndex: number) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const createOrder = async (orderData: Omit<Order, "id" | "date">) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const total = orderData.total;
    const adminCommission = total * 0.30;
    const sellerEarnings = total * 0.70;

    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      adminCommission,
      sellerEarnings,
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const cancelOrder = (orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "cancelled", returnReason: reason } : order
      )
    );
  };

  const returnOrder = (orderId: string, reason: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "returned", returnStatus: "pending", returnReason: reason } : order
      )
    );
  };

  const updateReturnStatus = (orderId: string, status: "approved" | "rejected") => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, returnStatus: status } : order
      )
    );
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  const removeItemFromOrder = (orderId: string, itemIndex: number) => {
    setOrders((prev) => prev.map(order => {
      if (order.id !== orderId) return order;
      
      const newItems = [...order.items];
      newItems.splice(itemIndex, 1);
      
      if (newItems.length === 0) {
        return { ...order, items: [], total: 0, subtotal: 0 };
      }

      const newSubtotal = newItems.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
      const newTotal = newSubtotal + order.shippingCost - (order.discount || 0);

      return {
        ...order,
        items: newItems,
        subtotal: newSubtotal,
        total: Math.max(0, newTotal)
      };
    }));
  };

  const updatePaymentStatus = (orderId: string, status: Order["paymentStatus"]) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, paymentStatus: status } : order
      )
    );
  };

  const getOrdersByUser = (userId: string) => {
    return orders.filter((order) => order.userId === userId);
  };

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((total, order) => total + order.total, 0);

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        updateOrderStatus,
        updatePaymentStatus,
        getOrdersByUser,
        totalRevenue,
        cancelOrder,
        returnOrder,
        updateReturnStatus,
        deleteOrder,
        removeItemFromOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return context;
};
