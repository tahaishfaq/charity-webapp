"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";
import { SessionExpiredDialog } from "@/components/auth/SessionExpiredDialog";

export function SessionProvider({ children }) {
  return (
    <NextAuthSessionProvider>
      {children}
      <SessionExpiredDialog />
    </NextAuthSessionProvider>
  );
}
