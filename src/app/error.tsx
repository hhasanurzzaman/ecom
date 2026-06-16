"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 rounded-full bg-red-50 flex items-center justify-center">
        <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" aria-hidden="true" />
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold mb-3">Something Went Wrong</h1>
      <p className="text-sm sm:text-base text-gray-text mb-8 max-w-sm mx-auto">
        We encountered an unexpected error. Please try again or return to the homepage.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={reset} size="lg">
          <RefreshCw className="w-4 h-4" />
          Try Again
        </Button>
        <Link href="/">
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
      {error.digest && (
        <p className="mt-8 text-xs text-gray-text">Error ID: {error.digest}</p>
      )}
    </div>
  );
}
