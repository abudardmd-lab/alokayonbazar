export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrderValue?: number;
  expiryDate: string;
}

export const coupons: Coupon[] = [
  {
    code: "WELCOME10",
    discountType: "percentage",
    discountValue: 10,
    minOrderValue: 500,
    expiryDate: "2030-12-31",
  },
  {
    code: "FLAT50",
    discountType: "fixed",
    discountValue: 50,
    minOrderValue: 1000,
    expiryDate: "2030-12-31",
  },
  {
    code: "SUMMER25",
    discountType: "percentage",
    discountValue: 25,
    minOrderValue: 2000,
    expiryDate: "2030-12-31",
  },
];
