import React, { useState } from "react";
import { useCoupons, Coupon } from "../../context/CouponContext";
import { Button } from "../../components/ui/Button";
import { Trash2, Plus, Tag } from "lucide-react";

export const AdminCoupons: React.FC = () => {
  const { coupons, addCoupon, deleteCoupon } = useCoupons();
  const [newCoupon, setNewCoupon] = useState<Omit<Coupon, "id" | "isActive">>({
    code: "",
    discountType: "percentage",
    discountAmount: 0,
    minPurchase: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCoupon({ ...newCoupon, isActive: true });
    setNewCoupon({
      code: "",
      discountType: "percentage",
      discountAmount: 0,
      minPurchase: 0,
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Manage Coupons</h2>

      {/* Add Coupon Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Coupon</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Code</label>
            <input
              type="text"
              required
              value={newCoupon.code}
              onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none uppercase"
              placeholder="SAVE10"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
            <select
              value={newCoupon.discountType}
              onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value as "percentage" | "fixed" })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (৳)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
            <input
              type="number"
              required
              min="0"
              value={newCoupon.discountAmount}
              onChange={(e) => setNewCoupon({ ...newCoupon, discountAmount: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Min Purchase</label>
            <input
              type="number"
              min="0"
              value={newCoupon.minPurchase}
              onChange={(e) => setNewCoupon({ ...newCoupon, minPurchase: Number(e.target.value) })}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
          <Button type="submit" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add
          </Button>
        </form>
      </div>

      {/* Coupon List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700">Code</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Discount</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Min Purchase</th>
                <th className="px-6 py-4 font-semibold text-slate-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-orange-500" /> {coupon.code}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {coupon.discountType === "percentage" ? `${coupon.discountAmount}%` : `৳${coupon.discountAmount}`}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {coupon.minPurchase ? `৳${coupon.minPurchase}` : "-"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete coupon "${coupon.code}"?`)) {
                          deleteCoupon(coupon.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                      title="Delete Coupon"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {coupons.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    No coupons found. Create one above!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
