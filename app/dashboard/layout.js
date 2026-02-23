import { getServerSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardLayoutClient } from "@/components/dashboard/DashboardLayoutClient";

export default async function DashboardLayout({ children }) {
  const session = await getServerSession();
  if (!session) redirect("/?callbackUrl=/dashboard&error=SessionRequired");
  if (session.user?.role === "admin") redirect("/admin");

  return <DashboardLayoutClient>{children}</DashboardLayoutClient>;
}
