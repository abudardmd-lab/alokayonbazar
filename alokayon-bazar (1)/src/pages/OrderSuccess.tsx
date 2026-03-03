import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle, ShoppingBag, ArrowRight, Home } from "lucide-react";
import { Button } from "../components/ui/Button";

export const OrderSuccess: React.FC = () => {
  const location = useLocation();
  const { orderId } = location.state || {};

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
        
        <div className="p-8 text-center">
          <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 fill-current" />
          </div>
          
          <h1 className="text-3xl font-black text-slate-900 mb-2">Order Confirmed!</h1>
          <p className="text-slate-500 mb-8">
            Thank you for your purchase. Your order has been received and is being processed.
          </p>

          {orderId && (
            <div className="bg-slate-50 rounded-2xl p-4 mb-8 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
              <p className="text-xl font-mono font-bold text-slate-900">#{orderId.slice(-8).toUpperCase()}</p>
            </div>
          )}

          <div className="space-y-3">
            <Link to="/dashboard">
              <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 font-bold shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" /> View My Orders
              </Button>
            </Link>
            
            <Link to="/">
              <Button variant="ghost" className="w-full text-slate-500 hover:text-slate-900 font-bold flex items-center justify-center gap-2">
                <Home className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
