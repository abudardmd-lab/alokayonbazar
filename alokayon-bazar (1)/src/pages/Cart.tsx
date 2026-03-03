import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, Tag, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useCoupons } from "../context/CouponContext";
import { useSettings } from "../context/SettingsContext";
import { Button } from "../components/ui/Button";
import { motion, AnimatePresence } from "motion/react";

export const Cart: React.FC = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice: subtotal,
    discountAmount: discount,
    finalTotal: total,
    applyCoupon,
    removeCoupon,
    coupon: appliedCoupon,
    clearCart
  } = useCart();
  const { validateCoupon } = useCoupons();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    
    const coupon = validateCoupon(couponCode.trim(), subtotal);
    
    if (coupon) {
      applyCoupon(coupon);
      setCouponMessage({ type: "success", text: "Coupon applied successfully!" });
      setCouponCode("");
    } else {
      setCouponMessage({ type: "error", text: "Invalid coupon code or minimum purchase not met." });
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mb-6 text-slate-400">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-md">
          Looks like you haven't added anything to your cart yet.
          Explore our products and find something you love!
        </p>
        <Link to="/">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={`${item.id}-${JSON.stringify(item.selectedVariation)}`}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-center"
                >
                  <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-slate-900 truncate pr-4">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.selectedVariation)}
                        className="text-slate-400 hover:text-red-500 transition-colors p-2 -mr-2"
                        title="Remove from Cart"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {item.selectedVariation && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {Object.entries(item.selectedVariation).map(([key, value]) => (
                          <span key={key} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md capitalize">
                            {key}: {value}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-between items-end">
                      <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedVariation)}
                          className="p-1 hover:bg-white rounded-md transition-colors disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4 text-slate-600" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedVariation)}
                          className="p-1 hover:bg-white rounded-md transition-colors"
                        >
                          <Plus className="w-4 h-4 text-slate-600" />
                        </button>
                      </div>
                      <div className="text-right">
                        {item.discountPrice ? (
                          <>
                            <div className="text-xs text-slate-400 line-through">৳{item.price * item.quantity}</div>
                            <div className="text-lg font-bold text-orange-600">৳{item.discountPrice * item.quantity}</div>
                          </>
                        ) : (
                          <div className="text-lg font-bold text-slate-900">৳{item.price * item.quantity}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <div className="flex justify-end pt-4">
              <Button variant="ghost" onClick={clearCart} className="text-red-500 hover:bg-red-50 hover:text-red-600">
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>

              {/* Coupon Code */}
              {settings.couponsEnabled && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Coupon Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none uppercase"
                    />
                    <Button onClick={handleApplyCoupon} variant="outline" className="border-slate-300">
                      Apply
                    </Button>
                  </div>
                  {couponMessage && (
                    <p className={`text-xs mt-2 ${couponMessage.type === "success" ? "text-green-600" : "text-red-500"}`}>
                      {couponMessage.text}
                    </p>
                  )}
                  {appliedCoupon && (
                    <div className="mt-3 flex justify-between items-center bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                      <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
                        <Tag className="w-4 h-4" />
                        {appliedCoupon.code} applied
                      </div>
                      <button onClick={removeCoupon} className="text-green-700 hover:text-red-500">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Available Vouchers */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Available Vouchers</h4>
                    <div className="space-y-2">
                      {useCoupons().coupons.filter(c => c.isActive).map(c => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setCouponCode(c.code);
                            // Auto apply if possible
                            const coupon = validateCoupon(c.code, subtotal);
                            if (coupon) applyCoupon(coupon);
                          }}
                          className="w-full flex items-center justify-between p-3 border border-dashed border-slate-200 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-orange-100 transition-colors">
                              <Tag className="w-4 h-4 text-slate-500 group-hover:text-orange-600" />
                            </div>
                            <div className="text-left">
                              <p className="text-sm font-bold text-slate-900">{c.code}</p>
                              <p className="text-[10px] text-slate-500">
                                {c.discountType === "percentage" ? `${c.discountAmount}% OFF` : `৳${c.discountAmount} OFF`}
                                {c.minPurchase && ` • Min. ৳${c.minPurchase}`}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Apply</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3 border-t border-slate-100 pt-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>৳{(subtotal || 0).toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-৳{(discount || 0).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="text-xs text-slate-400">(Calculated at checkout)</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
                  <span>Total</span>
                  <span>৳{(total || 0).toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={() => navigate("/checkout")}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </Button>
              
              <p className="text-xs text-slate-400 text-center mt-4">
                Secure Checkout - 100% Money Back Guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
