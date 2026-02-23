import { getServerSession } from "@/lib/auth";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, Settings, Megaphone } from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getServerSession();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-secondary leading-tight mb-2">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground text-lg">
          Welcome, {session?.user?.email}. Manage users, donations, and settings.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/admin/users" className="group block">
            <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <Users className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">Users</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm">View and manage donor and admin accounts.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/donations" className="group block">
            <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <DollarSign className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">Donations</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm">Review donation records and reports.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/campaigns" className="group block">
            <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <Megaphone className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">Campaigns</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm">Create and manage fundraising campaigns.</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/settings" className="group block">
            <Card className="h-full border-border bg-white p-6 shadow-sm card-hover group-hover:border-primary/20">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 transition-colors group-hover:bg-primary/15">
              <Settings className="w-6 h-6" />
            </span>
            <CardHeader className="p-0">
              <CardTitle className="text-lg group-hover:text-primary transition-colors">Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-0 pt-2">
              <p className="text-muted-foreground text-sm">Site and admin preferences.</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
