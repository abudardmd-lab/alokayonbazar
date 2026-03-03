import React, { createContext, useContext, useState, useEffect } from "react";

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountAmount: number;
  minPurchase?: number;
  isActive: boolean;
  expiryDate?: string; // ISO date string
}

interface CouponContextType {
  coupons: Coupon[];
  addCoupon: (coupon: Omit<Coupon, "id">) => void;
  deleteCoupon: (id: string) => void;
  validateCoupon: (code: string, cartTotal: number) => Coupon | null;
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export const CouponProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem("coupons");
    return saved ? JSON.parse(saved) : [
      { id: "1", code: "SAVE10", discountType: "percentage", discountAmount: 10, isActive: true, expiryDate: "2026-12-31" },
      { id: "2", code: "FLAT50", discountType: "fixed", discountAmount: 50, minPurchase: 500, isActive: true, expiryDate: "2026-12-31" },
      { id: "3", code: "CARTUP", discountType: "percentage", discountAmount: 15, isActive: true, expiryDate: "2026-12-31" },
    ];
  });

  useEffect(() => {
    localStorage.setItem("coupons", JSON.stringify(coupons));
  }, [coupons]);

  const addCoupon = (couponData: Omit<Coupon, "id">) => {
    const newCoupon = { ...couponData, id: Date.now().toString() };
    setCoupons((prev) => [...prev, newCoupon]);
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const validateCoupon = (code: string, cartTotal: number): Coupon | null => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive);
    if (!coupon) return null;
    
    // Check expiry
    if (coupon.expiryDate) {
      const expiry = new Date(coupon.expiryDate);
      const now = new Date();
      if (now > expiry) return null;
    }

    if (coupon.minPurchase && cartTotal < coupon.minPurchase) return null;
    return coupon;
  };

  return (
    <CouponContext.Provider value={{ coupons, addCoupon, deleteCoupon, validateCoupon }}>
      {children}
    </CouponContext.Provider>
  );
};

export const useCoupons = () => {
  const context = useContext(CouponContext);
  if (context === undefined) {
    throw new Error("useCoupons must be used within a CouponProvider");
  }
  return context;
};
