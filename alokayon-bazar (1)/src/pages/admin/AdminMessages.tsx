import React, { useState } from "react";
import { Mail, Trash2, CheckCircle, Reply } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useMessages } from "../../context/MessageContext";

export const AdminMessages: React.FC = () => {
  const { messages, markAsRead, deleteMessage, replyToMessage } = useMessages();
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const handleReply = (id: string) => {
    const text = replyText[id];
    if (text && text.trim()) {
      replyToMessage(id, text);
      setReplyingTo(null);
      setReplyText((prev) => {
        const newState = { ...prev };
        delete newState[id];
        return newState;
      });
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Customer Messages</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {messages.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            No messages yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900">Date</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900">Customer</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900">Subject</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900">Message</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900">Status</th>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {messages.map((msg) => (
                  <React.Fragment key={msg.id}>
                    <tr className={`hover:bg-slate-50 ${!msg.read ? "bg-orange-50/50" : ""}`}>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(msg.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        <div>{msg.name}</div>
                        <div className="text-xs text-slate-500">{msg.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {msg.subject || "No Subject"}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate" title={msg.message}>
                        {msg.message}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium w-fit ${
                            msg.read ? "bg-slate-100 text-slate-700" : "bg-orange-100 text-orange-700"
                          }`}>
                            {msg.read ? "READ" : "NEW"}
                          </span>
                          {msg.reply && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 w-fit">
                              REPLIED
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          {!msg.read && (
                            <Button variant="ghost" size="sm" onClick={() => markAsRead(msg.id)} className="text-green-600 hover:bg-green-50" title="Mark as Read">
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => setReplyingTo(replyingTo === msg.id ? null : msg.id)} 
                            className="text-blue-600 hover:bg-blue-50"
                            title="Reply"
                          >
                            <Reply className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => {
                            if (window.confirm("Are you sure you want to delete this message?")) {
                              deleteMessage(msg.id);
                            }
                          }} className="text-red-600 hover:bg-red-50" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                    {replyingTo === msg.id && (
                      <tr className="bg-slate-50">
                        <td colSpan={6} className="px-6 py-4">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={replyText[msg.id] || ""}
                              onChange={(e) => setReplyText({ ...replyText, [msg.id]: e.target.value })}
                              placeholder="Type your reply..."
                              className="flex-1 px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                            <Button onClick={() => handleReply(msg.id)} size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
                              Send Reply
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )}
                    {msg.reply && (
                      <tr className="bg-green-50/30">
                        <td colSpan={6} className="px-6 py-2 text-sm text-slate-600">
                          <span className="font-bold text-green-700">Reply:</span> {msg.reply}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
