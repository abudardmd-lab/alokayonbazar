import React from "react";
import { Mail, Trash2, Ban, UserCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export const SellerList: React.FC = () => {
  const { allUsers, deleteUser, toggleBan, toggleRole } = useAuth();
  
  const sellers = allUsers.filter(user => user.role === "seller");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Sellers</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Seller</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Company</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Email</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Joined</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sellers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No sellers found.
                  </td>
                </tr>
              ) : (
                sellers.map((user) => (
                  <tr key={user.id} className={`hover:bg-slate-50 ${user.isBanned ? "bg-red-50/50" : ""}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                          user.isBanned ? "bg-red-100 text-red-500" : "bg-blue-100 text-blue-500"
                        }`}>
                          {(user.name?.charAt(0) || "S").toUpperCase()}
                        </div>
                        <div>
                          <span className={`font-medium block ${user.isBanned ? "text-red-600 line-through" : "text-slate-900"}`}>
                            {user.name || "Unknown Seller"}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                      {user.companyName || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.isBanned
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {user.isBanned ? "BANNED" : "ACTIVE"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {user.joinedDate ? new Date(user.joinedDate).toLocaleDateString() : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-slate-400 hover:text-blue-500"
                          onClick={() => window.location.href = `mailto:${user.email}`}
                        >
                          <Mail className="w-4 h-4" />
                        </Button>
                        
                        <button
                          type="button"
                          className={`p-2 rounded-lg transition-colors ${
                            user.isBanned 
                              ? "bg-red-50 text-red-600 hover:bg-red-100" 
                              : "text-slate-400 hover:text-orange-500 hover:bg-orange-50"
                          }`}
                          onClick={() => {
                            if (window.confirm(user.isBanned ? "Unban this seller?" : "Ban this seller?")) {
                              toggleBan(user.id);
                            }
                          }}
                          title={user.isBanned ? "Unban Seller" : "Ban Seller"}
                        >
                          {user.isBanned ? <UserCheck className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                        </button>

                        <button
                          type="button"
                          className="p-2 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          onClick={() => {
                            if (window.confirm("Are you sure you want to delete this seller? This action cannot be undone.")) {
                              deleteUser(user.id);
                            }
                          }}
                          title="Delete Seller"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
