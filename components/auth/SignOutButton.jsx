"use client";

import { signOut } from "next-auth/react";
import { useAuthStore } from "@/store/authStore";
import { LogOut } from "lucide-react";

/**
 * Use this for Sign out actions so the user is redirected without seeing
 * NextAuth's default signout page. Clears session-expired state so the
 * SessionExpiredDialog does not appear on intentional sign out.
 */
export function handleSignOut() {
  useAuthStore.getState().clearSessionExpired();
  signOut({ callbackUrl: "/" });
}

export function SignOutButton({ children, className, asChild, ...props }) {
  return (
    <button
      type="button"
      onClick={handleSignOut}
      className={className}
      {...props}
    >
      {children ?? (
        <>
          <LogOut className="w-4 h-4" />
          Sign out
        </>
      )}
    </button>
  );
}
