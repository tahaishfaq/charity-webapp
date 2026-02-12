"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#F3F5F7] font-sans">
      <AlertCircle className="w-14 h-14 text-red-500 mb-4" aria-hidden />
      <h1 className="text-2xl font-heading font-bold text-secondary mb-2">
        Something went wrong
      </h1>
      <p className="text-muted-foreground text-center max-w-sm mb-8">
        We couldn’t complete your request. Please try again or return to the home page.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={reset} size="lg" className="rounded-lg font-bold">
          Try again
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-lg font-bold">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
