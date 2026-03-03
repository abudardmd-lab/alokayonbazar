import React, { useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import { Button } from "../../components/ui/Button";
import { Send } from "lucide-react";

export const AdminNotifications: React.FC = () => {
  const { addNotification } = useNotifications();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification(title, message); // Global notification (userId undefined)
    setTitle("");
    setMessage("");
    alert("Notification sent to all users!");
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Send Notifications</h2>
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="e.g. Flash Sale Alert!"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 outline-none"
              placeholder="Enter notification message..."
            />
          </div>
          <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
            <Send className="w-4 h-4 mr-2" /> Send Notification
          </Button>
        </form>
      </div>
    </div>
  );
};
