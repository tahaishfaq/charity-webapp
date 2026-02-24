import { getServerSession } from "@/lib/auth";
import { AdminDashboardClient } from "./AdminDashboardClient";

export default async function AdminDashboardPage() {
  const session = await getServerSession();

  return <AdminDashboardClient user={session?.user} />;
}
