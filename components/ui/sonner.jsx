"use client";

import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        classNames: {
          toast: "font-sans text-sm",
        },
      }}
      richColors
      closeButton
    />
  );
}
