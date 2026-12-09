"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("GENZSEI application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
        GENZSEI
      </p>

      <h1 className="mt-6 text-4xl font-bold">Something went wrong</h1>

      <p className="mt-3 max-w-md text-muted-foreground">
        We encountered an unexpected error. Please try again.
      </p>

      <button
        onClick={() => reset()}
        className="mt-8 rounded-lg bg-primary px-6 py-3 text-primary-foreground font-medium transition-opacity hover:opacity-90"
      >
        Try Again
      </button>
    </main>
  );
}
