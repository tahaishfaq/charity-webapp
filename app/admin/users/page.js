import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { AdminUsersClient } from "./AdminUsersClient";

export default async function AdminUsersPage() {
  await connectDB();
  const users = await User.find()
    .select("name email role createdAt")
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  const serialized = users.map((u) => ({
    _id: String(u._id),
    name: u.name || "",
    email: u.email,
    role: u.role,
    createdAt: u.createdAt?.toISOString?.() ?? u.createdAt,
  }));

  return (
    <div className="space-y-8">
      <div>
        <p className="text-muted-foreground">
          Manage donor and admin accounts. Use the search in the header to filter.
        </p>
      </div>
      <AdminUsersClient initialUsers={serialized} />
    </div>
  );
}
