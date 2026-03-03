import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

export interface Message {
  id: string;
  userId?: string; // Optional, for guest messages
  name: string;
  email: string;
  subject?: string;
  message: string;
  date: string;
  read: boolean;
  reply?: string; // Admin reply
}

interface MessageContextType {
  messages: Message[];
  sendMessage: (message: Omit<Message, "id" | "date" | "read">) => void;
  markAsRead: (id: string) => void;
  deleteMessage: (id: string) => void;
  replyToMessage: (id: string, reply: string) => void;
  getMessagesByUser: (userId: string) => Message[];
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("contactMessages");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("contactMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (messageData: Omit<Message, "id" | "date" | "read">) => {
    const newMessage: Message = {
      ...messageData,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => [newMessage, ...prev]);
  };

  const markAsRead = (id: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, read: true } : msg))
    );
  };

  const deleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const replyToMessage = (id: string, reply: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, reply, read: true } : msg))
    );
  };

  const getMessagesByUser = (userId: string) => {
    return messages.filter((msg) => msg.userId === userId);
  };

  return (
    <MessageContext.Provider
      value={{
        messages,
        sendMessage,
        markAsRead,
        deleteMessage,
        replyToMessage,
        getMessagesByUser,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (context === undefined) {
    throw new Error("useMessages must be used within a MessageProvider");
  }
  return context;
};
