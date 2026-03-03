import React from "react";
import { AdminSidebar } from "./AdminSidebar";

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <AdminSidebar />
      <div className="flex-1 overflow-x-hidden">
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
};
