"use client";

import { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

export function AdminLayoutClient({ children }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = () => setSheetOpen(false);

  return (
    <div className="flex overflow-hidden font-sans bg-[#F9FAFB]" style={{ height: "100dvh" }}>
      <AdminSidebar sheetOpen={sheetOpen} onSheetOpenChange={setSheetOpen} onLinkClick={closeSheet} />
      <div className="flex flex-col flex-1 min-w-0 min-h-0 overflow-hidden">
        <AdminHeader onMenuClick={() => setSheetOpen(true)} />
        <main
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden py-8 md:py-10 px-4 md:px-8"
          id="main"
          tabIndex={0}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
