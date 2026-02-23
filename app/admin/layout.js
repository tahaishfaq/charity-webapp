import { getServerSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminLayoutClient } from "@/components/admin/AdminLayoutClient";

export default async function AdminLayout({ children }) {
  const session = await getServerSession();
  if (!session) redirect("/?callbackUrl=/admin&error=SessionRequired");
  if (session.user?.role !== "admin") redirect("/dashboard");

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
