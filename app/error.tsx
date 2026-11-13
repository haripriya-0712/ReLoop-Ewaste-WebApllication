"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled platform error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-offwhite flex flex-col justify-center items-center px-4 sm:px-6 py-16 text-center text-charcoal-900">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 mx-auto flex items-center justify-center border border-red-200 shadow-xs">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-display uppercase tracking-widest text-status-error-text font-bold">
            Unexpected Circuit Disruption
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
            Something Went Wrong
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            A temporary component exception occurred. Diagnostic telemetry has been logged.
          </p>
          {error.message && (
            <div className="p-3 rounded-lg bg-sage-100 text-charcoal-700 text-xs font-mono text-left break-all border border-sage-200 mt-2">
              {error.message}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            variant="primary"
            onClick={() => reset()}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Try Again
          </Button>
          <Link href="/">
            <Button variant="outline" leftIcon={<Home className="w-4 h-4" />}>
              Back to Overview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

