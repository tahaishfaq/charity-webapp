import { AdminUsersClient } from "./AdminUsersClient";

export default async function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-muted-foreground">
          Manage donor and admin accounts. Use the search in the header to filter.
        </p>
      </div>
      <AdminUsersClient />
    </div>
  );
}
