import React from "react";
import { Mail, Trash2, Ban } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export const CustomerList: React.FC = () => {
  const { allUsers, deleteUser, toggleBan, toggleRole, user: currentUser } = useAuth();

  const customers = allUsers.filter(u => u.role !== "seller");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Customers</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Customer</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Email</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Role</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Joined</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((user) => (
                <tr key={user.id} className={`hover:bg-slate-50 ${user.isBanned ? "bg-red-50/50" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                        user.isBanned ? "bg-red-100 text-red-500" : "bg-slate-100 text-slate-500"
                      }`}>
                        {(user.name?.charAt(0) || "U").toUpperCase()}
                      </div>
                      <span className={`font-medium ${user.isBanned ? "text-red-600 line-through" : "text-slate-900"}`}>
                        {user.name || "Unknown User"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <select
                      value={user.role}
                      onChange={(e) => toggleRole(user.id, e.target.value as any)}
                      disabled={user.role === "admin" || (currentUser?.role === "moderator" && (user.role === "admin" || user.id === currentUser.id))}
                      className={`px-2 py-1 rounded-full text-xs font-medium border-none focus:ring-2 focus:ring-orange-500 cursor-pointer ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : user.role === "seller"
                          ? "bg-blue-100 text-blue-700"
                          : user.role === "moderator"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <option value="user">USER</option>
                      <option value="seller">SELLER</option>
                      <option value="moderator">MODERATOR</option>
                      <option value="admin" disabled>ADMIN</option>
                    </select>
                  </td>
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
                      {user.id !== currentUser?.id && (currentUser?.role === "admin" || currentUser?.role === "moderator") && (
                        <>
                          <button
                            type="button"
                            className={`p-2 rounded-lg transition-colors ${
                              user.isBanned 
                                ? "bg-red-50 text-red-600 hover:bg-red-100" 
                                : "text-slate-400 hover:text-orange-500 hover:bg-orange-50"
                            }`}
                            onClick={() => {
                              if (window.confirm(user.isBanned ? "Unban this user?" : "Ban this user?")) {
                                toggleBan(user.id);
                              }
                            }}
                            title={user.isBanned ? "Unban User" : "Ban User"}
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            className="p-2 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            disabled={user.role === "admin" && currentUser?.role === "moderator"}
                            onClick={() => {
                              if (user.role === "admin" && currentUser?.role === "moderator") {
                                alert("Moderators cannot delete administrators.");
                                return;
                              }
                              if (window.confirm("Delete this user? This action cannot be undone.")) {
                                deleteUser(user.id);
                              }
                            }}
                            title="Delete User"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
