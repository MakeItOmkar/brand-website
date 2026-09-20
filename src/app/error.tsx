"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="type-caption text-primary">System Fault</p>
      <h1 className="type-h1">Something went wrong.</h1>
      <p className="max-w-md text-muted-foreground">
        An unexpected error occurred while rendering this page. Our team has
        been notified — try again, or reach out if the issue persists.
      </p>
      <button
        type="button"
        onClick={reset}
        className="motion-button type-button mt-2 rounded-[0.5rem] bg-gradient-to-br from-[#d0bcff] to-[#6d3bd7] px-6 py-3 text-white hover:shadow-[0_0_20px_rgba(109,59,215,0.5)]"
      >
        Try Again
      </button>
    </div>
  );
}
