import React, { useState } from "react";
import { Save } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { Button } from "../../components/ui/Button";

export const Settings: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const [formData, setFormData] = useState(settings);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const val = type === "checkbox" ? checked : value;

    if (name.includes(".")) {
      const parts = name.split(".");
      if (parts.length === 3) {
        const [parent, child, subchild] = parts;
        setFormData((prev: any) => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: {
              ...prev[parent][child],
              [subchild]: val,
            }
          },
        }));
      } else {
        const [parent, child] = parts;
        setFormData((prev: any) => ({
          ...prev,
          [parent]: {
            ...prev[parent],
            [child]: val,
          },
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: val }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
    alert("Settings saved successfully!");
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8">Store Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
        {/* General Settings */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
            General Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Store Name</label>
              <input
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
              <input
                type="email"
                name="storeEmail"
                value={formData.storeEmail}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Support Phone</label>
              <input
                type="text"
                name="storePhone"
                value={formData.storePhone}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
              <input
                type="text"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Flash Sale Settings */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Flash Sale Settings
            </h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="flashSale.enabled"
                checked={formData.flashSale.enabled}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>
          
          {formData.flashSale.enabled && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  name="flashSale.title"
                  value={formData.flashSale.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Start Time</label>
                <input
                  type="datetime-local"
                  name="flashSale.startTime"
                  value={new Date(formData.flashSale.startTime).toISOString().slice(0, 16)}
                  onChange={(e) => {
                    setFormData((prev: any) => ({
                      ...prev,
                      flashSale: {
                        ...prev.flashSale,
                        startTime: new Date(e.target.value).toISOString()
                      }
                    }));
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                <input
                  type="datetime-local"
                  name="flashSale.endTime"
                  value={new Date(formData.flashSale.endTime).toISOString().slice(0, 16)}
                  onChange={(e) => {
                    setFormData((prev: any) => ({
                      ...prev,
                      flashSale: {
                        ...prev.flashSale,
                        endTime: new Date(e.target.value).toISOString()
                      }
                    }));
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Shipping & Tax */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
            Shipping & Tax
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Standard Shipping</label>
              <input
                type="number"
                name="shipping.standardRate"
                value={formData.shipping.standardRate}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Express Shipping</label>
              <input
                type="number"
                name="shipping.expressRate"
                value={formData.shipping.expressRate}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tax Rate (%)</label>
              <input
                type="number"
                name="taxRate"
                value={formData.taxRate}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
            Payment Methods
          </h2>
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
              <div>
                <h3 className="font-bold text-slate-900">Cash on Delivery (COD)</h3>
                <p className="text-sm text-slate-500">Allow customers to pay upon delivery</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="paymentMethods.cod"
                  checked={formData.paymentMethods.cod}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
              <div>
                <h3 className="font-bold text-slate-900">Credit / Debit Card</h3>
                <p className="text-sm text-slate-500">Enable secure card payments via gateway</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="paymentMethods.card"
                  checked={formData.paymentMethods.card}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>
            
            <div className="border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-900">bKash</h3>
                  <p className="text-sm text-slate-500">Enable bKash manual payments</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="paymentMethods.bkash.enabled"
                    checked={formData.paymentMethods.bkash.enabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                </label>
              </div>
              {formData.paymentMethods.bkash.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">bKash Number</label>
                    <input
                      type="text"
                      name="paymentMethods.bkash.number"
                      value={formData.paymentMethods.bkash.number}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Account Type</label>
                    <select
                      name="paymentMethods.bkash.type"
                      value={formData.paymentMethods.bkash.type}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="personal">Personal</option>
                      <option value="merchant">Merchant</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-slate-900">Nagad</h3>
                  <p className="text-sm text-slate-500">Enable Nagad manual payments</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="paymentMethods.nagad.enabled"
                    checked={formData.paymentMethods.nagad.enabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                </label>
              </div>
              {formData.paymentMethods.nagad.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nagad Number</label>
                    <input
                      type="text"
                      name="paymentMethods.nagad.number"
                      value={formData.paymentMethods.nagad.number}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Account Type</label>
                    <select
                      name="paymentMethods.nagad.type"
                      value={formData.paymentMethods.nagad.type}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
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

        {/* Promotions & Marketing */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
            Promotions & Marketing
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
              <div>
                <h3 className="font-bold text-slate-900">Enable Coupons</h3>
                <p className="text-sm text-slate-500">Allow customers to use coupon codes at checkout</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="couponsEnabled"
                  checked={formData.couponsEnabled}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">Flash Sale</h3>
                  <p className="text-sm text-slate-500">Display a countdown timer and special banner on homepage</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="flashSale.enabled"
                    checked={formData.flashSale?.enabled}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                </label>
              </div>

              {formData.flashSale?.enabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sale Title</label>
                    <input
                      type="text"
                      name="flashSale.title"
                      value={formData.flashSale?.title || ""}
                      onChange={handleChange}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g. Super Sale Is Live Now"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                    <input
                      type="datetime-local"
                      name="flashSale.endTime"
                      value={formData.flashSale?.endTime ? new Date(formData.flashSale.endTime).toISOString().slice(0, 16) : ""}
                      onChange={(e) => {
                        // Convert local time back to ISO string for storage
                        const date = new Date(e.target.value);
                        setFormData((prev: any) => ({
                          ...prev,
                          flashSale: {
                            ...prev.flashSale,
                            endTime: date.toISOString(),
                          }
                        }));
                      }}
                      className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">
            Social Media Links
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Facebook URL</label>
              <input
                type="url"
                name="socialLinks.facebook"
                value={formData.socialLinks.facebook}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Instagram URL</label>
              <input
                type="url"
                name="socialLinks.instagram"
                value={formData.socialLinks.instagram}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Developer Info */}
        <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Developer Info
            </h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="developerInfo.enabled"
                checked={formData.developerInfo?.enabled}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
            </label>
          </div>
          {formData.developerInfo?.enabled && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Developer Name</label>
                <input
                  type="text"
                  name="developerInfo.name"
                  value={formData.developerInfo?.name || ""}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Developer Link</label>
                <input
                  type="url"
                  name="developerInfo.link"
                  value={formData.developerInfo?.link || ""}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600">
            <Save className="w-5 h-5 mr-2" /> Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
