"use client";

export default function DashboardTemplate({ children }) {
  return (
    <div className="animate-in fade-in duration-300">
      {children}
    </div>
  );
}
