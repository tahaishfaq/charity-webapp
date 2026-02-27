import { getServerSession } from "@/lib/auth";
import { DashboardClient } from "./DashboardClient";

export default async function DashboardPage() {
  const session = await getServerSession();

  return <DashboardClient user={session?.user} />;
}
