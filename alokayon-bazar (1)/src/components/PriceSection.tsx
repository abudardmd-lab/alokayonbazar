import React from "react";
import { Tag } from "lucide-react";

interface PriceSectionProps {
  price: number;
  discountPrice?: number;
  currency?: string;
  showVoucherTag?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const PriceSection: React.FC<PriceSectionProps> = ({
  price,
  discountPrice,
  currency = "৳",
  showVoucherTag = false,
  className = "",
  size = "md",
}) => {
  const hasDiscount = discountPrice && discountPrice < price;
  const discountPercentage = hasDiscount
    ? Math.round(((price - discountPrice!) / price) * 100)
    : 0;

  const sizeClasses = {
    sm: {
      current: "text-lg font-bold",
      old: "text-xs",
      badge: "text-[10px] px-1.5 py-0.5",
    },
    md: {
      current: "text-2xl font-bold",
      old: "text-sm",
      badge: "text-xs px-2 py-1",
    },
    lg: {
      current: "text-4xl font-bold",
      old: "text-xl",
      badge: "text-sm px-3 py-1",
    },
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className="flex items-center gap-3 flex-wrap">
        <span className={`${currentSize.current} text-orange-600`}>
          {currency}{(discountPrice || price || 0).toFixed(2)}
        </span>
        {hasDiscount && (
          <>
            <span className={`${currentSize.old} text-slate-400 line-through`}>
              {currency}{(price || 0).toFixed(2)}
            </span>
            <span className={`${currentSize.badge} bg-orange-100 text-orange-600 font-bold rounded-full`}>
              -{discountPercentage}%
            </span>
          </>
        )}
      </div>
      {showVoucherTag && (
        <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium bg-green-50 w-fit px-2 py-1 rounded-md border border-green-100">
          <Tag className="w-3 h-3" />
          <span>Voucher Available</span>
        </div>
      )}
    </div>
  );
};
