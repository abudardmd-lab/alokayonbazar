import React, { useState } from "react";
import { Send, MessageSquare, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useMessages } from "../../context/MessageContext";
import { Button } from "../../components/ui/Button";

export const UserMessages: React.FC = () => {
  const { user } = useAuth();
  const { sendMessage, getMessagesByUser } = useMessages();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const userMessages = user ? getMessagesByUser(user.id) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user && message.trim()) {
      sendMessage({
        userId: user.id,
        name: user.name,
        email: user.email,
        subject: subject.trim() || "No Subject",
        message: message.trim(),
      });
      setSubject("");
      setMessage("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">My Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Message Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Send className="w-5 h-5 text-orange-500" />
            Send a Message
          </h2>
          
          {success && (
            <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
              Message sent successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="What is this about?"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Type your message here..."
              />
            </div>
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
              Send Message
            </Button>
          </form>
        </div>

        {/* Message History */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-500" />
            Message History
          </h2>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {userMessages.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                You haven't sent any messages yet.
              </div>
            ) : (
              userMessages.map((msg) => (
                <div key={msg.id} className="border border-slate-100 rounded-lg p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-slate-900">{msg.subject}</h3>
                    <span className="text-xs text-slate-500">{new Date(msg.date).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{msg.message}</p>
                  
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      msg.read ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {msg.read ? "Seen" : "Sent"}
                    </span>
                    {msg.reply && (
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-700">
                        Replied
                      </span>
                    )}
                  </div>

                  {msg.reply && (
                    <div className="mt-3 pt-3 border-t border-slate-100 bg-slate-50/50 -mx-4 -mb-4 p-4 rounded-b-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
                        <span className="text-xs font-bold text-slate-900">Admin Reply</span>
                      </div>
                      <p className="text-sm text-slate-700">{msg.reply}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
