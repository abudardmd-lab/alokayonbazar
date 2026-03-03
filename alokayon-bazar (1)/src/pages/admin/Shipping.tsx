import React, { useState } from "react";
import { Save, Truck, MapPin } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { Button } from "../../components/ui/Button";

export const Shipping: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const [shipping, setShipping] = useState(settings.shipping);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      updateSettings({ ...settings, shipping });
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Shipping Settings</h1>
        <Button onClick={handleSave} disabled={isSaving} className="w-full sm:w-auto bg-slate-900 text-white">
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Delivery Charges */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Truck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Delivery Charges</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Inside City (Standard)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">৳</span>
                <input
                  type="number"
                  value={shipping.standardRate}
                  onChange={(e) =>
                    setShipping({ ...shipping, standardRate: Number(e.target.value) })
                  }
                  className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">Delivery charge for Dhaka city</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Outside City (Express)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">৳</span>
                <input
                  type="number"
                  value={shipping.expressRate}
                  onChange={(e) =>
                    setShipping({ ...shipping, expressRate: Number(e.target.value) })
                  }
                  className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">Delivery charge for outside Dhaka</p>
            </div>
          </div>
        </div>

        {/* Free Shipping Rules */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 text-green-600 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Free Shipping Rules</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Free Shipping Threshold
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">৳</span>
                <input
                  type="number"
                  value={shipping.freeShippingThreshold}
                  onChange={(e) =>
                    setShipping({
                      ...shipping,
                      freeShippingThreshold: Number(e.target.value),
                    })
                  }
                  className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Orders above this amount will get free shipping
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
