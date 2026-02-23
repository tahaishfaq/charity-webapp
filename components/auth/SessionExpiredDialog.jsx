"use client";

import { signOut } from "next-auth/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

export function SessionExpiredDialog() {
  const { sessionExpired, clearSessionExpired } = useAuthStore();

  const handleRefresh = () => {
    clearSessionExpired();
    window.location.reload();
  };

  const handleLogout = () => {
    clearSessionExpired();
    signOut({ callbackUrl: "/" });
  };

  return (
    <Dialog open={sessionExpired} onOpenChange={(open) => !open && clearSessionExpired()}>
      <DialogContent className="sm:max-w-md rounded-xl">
        <DialogHeader>
          <DialogTitle>Session expired</DialogTitle>
          <DialogDescription>
            Your session has expired. Refresh the page to sign in again, or sign out and return to the home page.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleLogout} className="rounded-lg">
            Sign out
          </Button>
          <Button onClick={handleRefresh} className="rounded-lg bg-primary hover:bg-primary/90">
            Refresh page
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
