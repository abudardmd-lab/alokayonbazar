import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "../data/products";
import { Coupon } from "./CouponContext";

export interface CartItem extends Product {
  quantity: number;
  selectedVariation?: { [key: string]: string };
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedVariation?: { [key: string]: string }) => void;
  removeFromCart: (productId: string, selectedVariation?: { [key: string]: string }) => void;
  updateQuantity: (productId: string, quantity: number, selectedVariation?: { [key: string]: string }) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
  coupon: Coupon | null;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  discountAmount: number;
  finalTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [coupon, setCoupon] = useState<Coupon | null>(() => {
    const savedCoupon = localStorage.getItem("appliedCoupon");
    return savedCoupon ? JSON.parse(savedCoupon) : null;
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem("appliedCoupon", JSON.stringify(coupon));
    } else {
      localStorage.removeItem("appliedCoupon");
    }
  }, [coupon]);

  const addToCart = (product: Product, quantity: number = 1, selectedVariation?: { [key: string]: string }) => {
    setCartItems((prevItems) => {
      const variationKey = selectedVariation ? JSON.stringify(selectedVariation) : "";
      const existingItem = prevItems.find(
        (item) => 
          item.id === product.id && 
          (selectedVariation ? JSON.stringify(item.selectedVariation) === variationKey : !item.selectedVariation)
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && 
          (selectedVariation ? JSON.stringify(item.selectedVariation) === variationKey : !item.selectedVariation)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity, selectedVariation }];
    });
  };

  const removeFromCart = (productId: string, selectedVariation?: { [key: string]: string }) => {
    setCartItems((prevItems) => 
      prevItems.filter(item => {
        const itemVarKey = item.selectedVariation ? JSON.stringify(item.selectedVariation) : "";
        const targetVarKey = selectedVariation ? JSON.stringify(selectedVariation) : "";
        
        if (item.id === productId && itemVarKey === targetVarKey) {
          return false; // Remove this item
        }
        return true; // Keep others
      })
    );
  };

  const updateQuantity = (productId: string, quantity: number, selectedVariation?: { [key: string]: string }) => {
    if (quantity < 1) {
      removeFromCart(productId, selectedVariation);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        const itemVarKey = item.selectedVariation ? JSON.stringify(item.selectedVariation) : "";
        const targetVarKey = selectedVariation ? JSON.stringify(selectedVariation) : "";

        if (item.id === productId && itemVarKey === targetVarKey) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCoupon(null);
  };

  const applyCoupon = (newCoupon: Coupon) => {
    setCoupon(newCoupon);
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.discountPrice || item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  let discountAmount = 0;
  if (coupon) {
    if (coupon.discountType === "percentage") {
      discountAmount = (totalPrice * coupon.discountAmount) / 100;
    } else {
      discountAmount = coupon.discountAmount;
    }
  }

  // Ensure discount doesn't exceed total
  if (discountAmount > totalPrice) {
    discountAmount = totalPrice;
  }

  const finalTotal = totalPrice - discountAmount;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalPrice,
        totalItems,
        coupon,
        applyCoupon,
        removeCoupon,
        discountAmount,
        finalTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
