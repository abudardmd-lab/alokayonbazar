import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, CreditCard, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useOrder } from "../context/OrderContext";
import { useSettings } from "../context/SettingsContext";
import { useProducts } from "../context/ProductContext";
import { Button } from "../components/ui/Button";

import { LocationPicker } from "../components/LocationPicker";

import { useNotifications } from "../context/NotificationContext";

export const Checkout: React.FC = () => {
  const { cartItems, subtotal, discount, totalPrice, clearCart, appliedCoupon } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrder();
  const { settings } = useSettings();
  const { products, updateProduct } = useProducts();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phone: "+880",
    division: "Dhaka",
    district: "Dhaka",
    address: "",
    email: user?.email || "",
  });

  const handleLocationSelect = (lat: number, lng: number, address: string) => {
    setFormData(prev => ({
      ...prev,
      address: address || `${lat}, ${lng}`
    }));
  };

  const [deliveryType, setDeliveryType] = useState<"inside" | "outside">("inside");
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState<string>("Morning (9 AM - 12 PM)");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bkash" | "nagad" | "card">("cod");
  const [transactionId, setTransactionId] = useState("");
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate shipping cost based on delivery type and free shipping threshold
  const shippingCost =
    subtotal >= settings.shipping.freeShippingThreshold
      ? 0
      : deliveryType === "inside"
      ? settings.shipping.standardRate
      : settings.shipping.expressRate;

  const grandTotal = totalPrice + shippingCost;

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.phone.startsWith("+880") || formData.phone.length < 13) {
      alert("Please enter a valid Bangladesh phone number starting with +880");
      return;
    }

    if ((paymentMethod === "bkash" || paymentMethod === "nagad") && !transactionId) {
      alert("Please enter Transaction ID");
      return;
    }

    if (paymentMethod === "card") {
      setShowPaymentGateway(true);
      return;
    }

    processOrder();
  };

  const processOrder = async () => {
    setIsSubmitting(true);
    const orderData = {
      items: cartItems,
      total: grandTotal,
      subtotal,
      discount,
      shippingCost,
      shippingAddress: {
        fullName: formData.fullName,
        phone: formData.phone,
        address: `${formData.address}, ${formData.district}, ${formData.division}`,
        city: formData.district,
        postalCode: "0000",
        country: "Bangladesh",
      },
      paymentMethod,
      paymentStatus: paymentMethod === "cod" ? "pending" : "paid",
      transactionId: transactionId || undefined,
      status: "pending" as const,
      deliveryTimeSlot,
      couponCode: appliedCoupon?.code,
      userId: user?.id,
    };

    try {
      await createOrder(orderData);
      
      // Reduce stock for each item
      cartItems.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
          const newStock = Math.max(0, product.stock - item.quantity);
          updateProduct(product.id, { ...product, stock: newStock });
        }
      });

      // Global notification for all users
      addNotification(
        "New Order Placed",
        `A new order has been placed by ${formData.fullName} for ৳${grandTotal.toFixed(2)}`
      );

      setPaymentStatus("success");
      setTimeout(() => {
        clearCart();
        navigate("/order-success", { state: { orderId: orderData.transactionId || Date.now().toString() } });
      }, 2000);
    } catch (error) {
      console.error("Order failed:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMockPayment = () => {
    setPaymentStatus("processing");
    setTimeout(() => {
      setPaymentStatus("success");
      setTimeout(() => {
        setShowPaymentGateway(false);
        processOrder();
      }, 1500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 text-center">Checkout</h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Customer Info & Delivery */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Info */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" /> Customer Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val.startsWith("+880")) {
                        setFormData({ ...formData, phone: val });
                      } else if (val.length < 4) {
                        setFormData({ ...formData, phone: "+880" });
                      }
                    }}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="+880 17xxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Division</label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                    <option value="Barisal">Barisal</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Rangpur">Rangpur</option>
                    <option value="Mymensingh">Mymensingh</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
                  <input
                    type="text"
                    required
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Address</label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                    placeholder="House, Road, Area, etc."
                  />
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Set Delivery Location on Map</label>
                    <LocationPicker onLocationSelect={handleLocationSelect} />
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Type */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-orange-500" /> Delivery Method
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label
                  className={`relative flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                    deliveryType === "inside"
                      ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500"
                      : "border-slate-200 hover:border-orange-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="inside"
                    checked={deliveryType === "inside"}
                    onChange={() => setDeliveryType("inside")}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-slate-900">Inside Dhaka</div>
                    <div className="text-sm text-slate-500">2-3 Days Delivery</div>
                  </div>
                  <div className="font-bold text-slate-900">৳{settings.shipping.standardRate}</div>
                  {deliveryType === "inside" && (
                    <CheckCircle className="absolute top-4 right-4 w-5 h-5 text-orange-500" />
                  )}
                </label>

                <label
                  className={`relative flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                    deliveryType === "outside"
                      ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500"
                      : "border-slate-200 hover:border-orange-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="outside"
                    checked={deliveryType === "outside"}
                    onChange={() => setDeliveryType("outside")}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-slate-900">Outside Dhaka</div>
                    <div className="text-sm text-slate-500">3-5 Days Delivery</div>
                  </div>
                  <div className="font-bold text-slate-900">৳{settings.shipping.expressRate}</div>
                  {deliveryType === "outside" && (
                    <CheckCircle className="absolute top-4 right-4 w-5 h-5 text-orange-500" />
                  )}
                </label>
              </div>
            </div>

            {/* Delivery Time Slot */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-orange-500" /> Preferred Delivery Time
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: "morning", label: "Morning", time: "9 AM - 12 PM" },
                  { id: "afternoon", label: "Afternoon", time: "12 PM - 4 PM" },
                  { id: "evening", label: "Evening", time: "4 PM - 8 PM" },
                ].map((slot) => {
                  const slotValue = `${slot.label} (${slot.time})`;
                  return (
                    <label
                      key={slot.id}
                      className={`relative flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${
                        deliveryTimeSlot === slotValue
                          ? "border-orange-500 bg-orange-50 ring-1 ring-orange-500"
                          : "border-slate-200 hover:border-orange-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeSlot"
                        value={slotValue}
                        checked={deliveryTimeSlot === slotValue}
                        onChange={() => setDeliveryTimeSlot(slotValue)}
                        className="sr-only"
                      />
                      <div className="font-bold text-slate-900">{slot.label}</div>
                      <div className="text-xs text-slate-500">{slot.time}</div>
                      {deliveryTimeSlot === slotValue && (
                        <CheckCircle className="absolute top-4 right-4 w-4 h-4 text-orange-500" />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-orange-500" /> Payment Method
              </h2>
              <div className="space-y-4">
                {settings.paymentMethods.cod && (
                  <label className="flex items-center p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="w-4 h-4 text-orange-600 focus:ring-orange-500"
                    />
                    <span className="ml-3 font-medium text-slate-900">Cash on Delivery</span>
                  </label>
                )}

                {settings.paymentMethods.bkash.enabled && (
                  <div className={`border rounded-xl overflow-hidden ${paymentMethod === "bkash" ? "border-pink-500 ring-1 ring-pink-500" : "border-slate-200"}`}>
                    <label className="flex items-center p-4 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="payment"
                        value="bkash"
                        checked={paymentMethod === "bkash"}
                        onChange={() => setPaymentMethod("bkash")}
                        className="w-4 h-4 text-pink-600 focus:ring-pink-500"
                      />
                      <span className="ml-3 font-medium text-slate-900">bKash Payment</span>
                    </label>
                    {paymentMethod === "bkash" && (
                      <div className="p-4 bg-pink-50 border-t border-pink-100">
                        <p className="text-sm text-slate-700 mb-2">
                          Please send money to this number: <span className="font-bold">{settings.paymentMethods.bkash.number}</span> ({settings.paymentMethods.bkash.type})
                        </p>
                        <input
                          type="text"
                          placeholder="Enter Transaction ID"
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                {settings.paymentMethods.nagad.enabled && (
                  <div className={`border rounded-xl overflow-hidden ${paymentMethod === "nagad" ? "border-orange-500 ring-1 ring-orange-500" : "border-slate-200"}`}>
                    <label className="flex items-center p-4 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="payment"
                        value="nagad"
                        checked={paymentMethod === "nagad"}
                        onChange={() => setPaymentMethod("nagad")}
                        className="w-4 h-4 text-orange-600 focus:ring-orange-500"
                      />
                      <span className="ml-3 font-medium text-slate-900">Nagad Payment</span>
                    </label>
                    {paymentMethod === "nagad" && (
                      <div className="p-4 bg-orange-50 border-t border-orange-100">
                        <p className="text-sm text-slate-700 mb-2">
                          Please send money to this number: <span className="font-bold">{settings.paymentMethods.nagad.number}</span> ({settings.paymentMethods.nagad.type})
                        </p>
                        <input
                          type="text"
                          placeholder="Enter Transaction ID"
                          value={transactionId}
                          onChange={(e) => setTransactionId(e.target.value)}
                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                {settings.paymentMethods.card && (
                  <div className={`border rounded-xl overflow-hidden ${paymentMethod === "card" ? "border-blue-500 ring-1 ring-blue-500" : "border-slate-200"}`}>
                    <label className="flex items-center p-4 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-3 font-medium text-slate-900">Credit / Debit Card</span>
                    </label>
                    {paymentMethod === "card" && (
                      <div className="p-4 bg-blue-50 border-t border-blue-100">
                        <p className="text-sm text-slate-700 mb-2">
                          You will be redirected to our secure payment gateway (SSLCommerz/Stripe) to complete your purchase.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${JSON.stringify(item.selectedVariation)}`} className="flex gap-3">
                    <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-slate-900 line-clamp-2">{item.name}</h4>
                      <p className="text-xs text-slate-500">
                        Qty: {item.quantity} 
                        {item.selectedVariation && (
                          <span className="ml-1">
                            ({Object.values(item.selectedVariation).join(", ")})
                          </span>
                        )}
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        ৳{(((item.discountPrice || item.price) || 0) * (item.quantity || 0)).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>৳{(subtotal || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Delivery Charge</span>
                  <span>৳{(shippingCost || 0).toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-৳{(discount || 0).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span>৳{(grandTotal || 0).toFixed(2)}</span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-500/20"
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </Button>
              
              <p className="text-xs text-center text-slate-400 mt-4">
                By placing this order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </form>
      </div>

      {/* Success Overlay for COD/Other */}
      {paymentStatus === "success" && !showPaymentGateway && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl text-center space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-900">Order Successful!</h3>
              <p className="text-slate-500">Thank you for your purchase. Redirecting...</p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Gateway Modal */}
      {showPaymentGateway && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-slate-900 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center font-black text-xl">S</div>
                <div>
                  <h3 className="font-bold">Secure Checkout</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">SSLCommerz Secured</p>
                </div>
              </div>
              <button onClick={() => setShowPaymentGateway(false)} className="text-slate-400 hover:text-white">
                <AlertCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-8">
              {paymentStatus === "idle" ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-500 mb-1">Amount to Pay</p>
                    <h2 className="text-4xl font-black text-slate-900">৳{grandTotal.toFixed(2)}</h2>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Card Number</label>
                      <input 
                        type="text" 
                        placeholder="xxxx xxxx xxxx xxxx" 
                        className="w-full bg-transparent font-mono text-lg outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Expiry</label>
                        <input 
                          type="text" 
                          placeholder="MM/YY" 
                          className="w-full bg-transparent font-mono text-lg outline-none"
                        />
                      </div>
                      <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">CVV</label>
                        <input 
                          type="text" 
                          placeholder="***" 
                          className="w-full bg-transparent font-mono text-lg outline-none"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleMockPayment}
                    className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-xl shadow-orange-500/20"
                  >
                    Pay Now
                  </Button>
                  
                  <div className="flex items-center justify-center gap-4 opacity-50 grayscale">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-4" alt="Visa" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-6" alt="Mastercard" />
                  </div>
                </div>
              ) : paymentStatus === "processing" ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Processing Payment</h3>
                    <p className="text-slate-500">Please do not close this window...</p>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Payment Successful!</h3>
                    <p className="text-slate-500">Redirecting to your dashboard...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
