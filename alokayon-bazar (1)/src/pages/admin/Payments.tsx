import React, { useState } from "react";
import { Save, CreditCard, Smartphone, Banknote } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export const Payments: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const { user } = useAuth();
  const [paymentMethods, setPaymentMethods] = useState(settings.paymentMethods);
  const [isSaving, setIsSaving] = useState(false);

  const isAdmin = user?.role === "admin";

  const handleSave = () => {
    if (!isAdmin) {
      alert("Only administrators can change payment settings.");
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      updateSettings({ ...settings, paymentMethods });
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Payment Methods</h1>
        <Button 
          onClick={handleSave} 
          disabled={isSaving || !isAdmin} 
          className={`w-full sm:w-auto ${!isAdmin ? "bg-slate-300 cursor-not-allowed" : "bg-slate-900 text-white"}`}
        >
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? "Saving..." : isAdmin ? "Save Changes" : "Admin Only"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Cash on Delivery */}
        <div className={`bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between ${!isAdmin ? "opacity-75 pointer-events-none" : ""}`}>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-2 sm:p-3 bg-green-100 text-green-600 rounded-lg shrink-0">
              <Banknote className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">Cash on Delivery (COD)</h3>
              <p className="text-xs sm:text-sm text-slate-500">Enable cash payment upon delivery</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={paymentMethods.cod}
              onChange={(e) =>
                setPaymentMethods({ ...paymentMethods, cod: e.target.checked })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>

        {/* bKash */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="p-2 sm:p-3 bg-pink-100 text-pink-600 rounded-lg shrink-0">
                <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">bKash Payment</h3>
                <p className="text-xs sm:text-sm text-slate-500">Configure bKash merchant/personal number</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={paymentMethods.bkash.enabled}
                onChange={(e) =>
                  setPaymentMethods({
                    ...paymentMethods,
                    bkash: { ...paymentMethods.bkash, enabled: e.target.checked },
                  })
                }
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-pink-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-600"></div>
            </label>
          </div>

          {paymentMethods.bkash.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 sm:pl-16">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  bKash Number
                </label>
                <input
                  type="text"
                  value={paymentMethods.bkash.number}
                  onChange={(e) =>
                    setPaymentMethods({
                      ...paymentMethods,
                      bkash: { ...paymentMethods.bkash, number: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="017xxxxxxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Account Type
                </label>
                <select
                  value={paymentMethods.bkash.type}
                  onChange={(e) =>
                    setPaymentMethods({
                      ...paymentMethods,
                      bkash: {
                        ...paymentMethods.bkash,
                        type: e.target.value as "personal" | "merchant",
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  <option value="personal">Personal</option>
                  <option value="merchant">Merchant</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Nagad */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="p-2 sm:p-3 bg-orange-100 text-orange-600 rounded-lg shrink-0">
                <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">Nagad Payment</h3>
                <p className="text-xs sm:text-sm text-slate-500">Configure Nagad merchant/personal number</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={paymentMethods.nagad.enabled}
                onChange={(e) =>
                  setPaymentMethods({
                    ...paymentMethods,
                    nagad: { ...paymentMethods.nagad, enabled: e.target.checked },
                  })
                }
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
            </label>
          </div>

          {paymentMethods.nagad.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-0 sm:pl-16">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Nagad Number
                </label>
                <input
                  type="text"
                  value={paymentMethods.nagad.number}
                  onChange={(e) =>
                    setPaymentMethods({
                      ...paymentMethods,
                      nagad: { ...paymentMethods.nagad, number: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="017xxxxxxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Account Type
                </label>
                <select
                  value={paymentMethods.nagad.type}
                  onChange={(e) =>
                    setPaymentMethods({
                      ...paymentMethods,
                      nagad: {
                        ...paymentMethods.nagad,
                        type: e.target.value as "personal" | "merchant",
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="personal">Personal</option>
                  <option value="merchant">Merchant</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
