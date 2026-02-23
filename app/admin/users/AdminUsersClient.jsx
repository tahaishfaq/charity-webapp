"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Loader2, ShieldCheck, User } from "lucide-react";
import { toast } from "sonner";

export function AdminUsersClient({ initialUsers }) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState(q);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => setSearch(q), [q]);

  const filtered = search.trim()
    ? users.filter(
        (u) =>
          u.name?.toLowerCase().includes(search.toLowerCase()) ||
          u.email?.toLowerCase().includes(search.toLowerCase())
      )
    : users;

  async function toggleRole(userId, currentRole) {
    const newRole = currentRole === "admin" ? "donor" : "admin";
    if (!confirm(`Change this user's role to "${newRole}"?`)) return;
    setLoadingId(userId);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
        toast.success(`User role updated to ${newRole}.`);
      } else {
        toast.error("Failed to update role.");
      }
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="space-y-4">
      {filtered.length === 0 ? (
        <Card className="border-border bg-white">
          <CardContent className="p-8 md:p-12 text-center">
            <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No users found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((u) => (
            <Card key={u._id} className="border-border bg-white">
              <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0">
                    {u.role === "admin" ? <ShieldCheck className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-secondary truncate">{u.name || u.email}</p>
                    <p className="text-sm text-muted-foreground truncate">{u.email}</p>
                    <p className="text-xs text-muted-foreground">Joined {new Date(u.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={u.role === "admin" ? "default" : "secondary"}>
                    {u.role === "admin" ? "Admin" : "Donor"}
                  </Badge>
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={loadingId === u._id}
                    onClick={() => toggleRole(u._id, u.role)}
                  >
                    {loadingId === u._id ? <Loader2 className="w-3 h-3 animate-spin" /> : u.role === "admin" ? "Make Donor" : "Make Admin"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
