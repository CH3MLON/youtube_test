"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { AuthProvider } from "@/lib/auth";

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <AuthProvider>
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar isOpen={sidebarOpen} />
      <main
        className={`mt-14 min-h-[calc(100vh-56px)] transition-all duration-200 ${
          sidebarOpen ? "ml-56" : "ml-[72px]"
        }`}
      >
        <div className="p-6">{children}</div>
      </main>
    </AuthProvider>
  );
}
