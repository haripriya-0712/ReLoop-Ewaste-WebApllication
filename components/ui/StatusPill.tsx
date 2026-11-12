"use client";

import React, { type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type StatusVariant =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral"
  | "forest"
  | "signal";

export interface StatusPillProps {
  children: ReactNode;
  variant?: StatusVariant;
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

export function StatusPill({
  children,
  variant = "neutral",
  size = "md",
  dot = true,
  className,
}: StatusPillProps) {
  const variantStyles: Record<StatusVariant, { pill: string; dot: string }> = {
    success: {
      pill: "bg-status-success-bg text-status-success-text border-status-success-border",
      dot: "bg-status-success-text",
    },
    warning: {
      pill: "bg-status-warning-bg text-status-warning-text border-status-warning-border",
      dot: "bg-status-warning-text",
    },
    error: {
      pill: "bg-status-error-bg text-status-error-text border-status-error-border",
      dot: "bg-status-error-text",
    },
    info: {
      pill: "bg-status-info-bg text-status-info-text border-status-info-border",
      dot: "bg-status-info-text",
    },
    neutral: {
      pill: "bg-sage-100 text-charcoal-700 border-sage-300",
      dot: "bg-charcoal-500",
    },
    forest: {
      pill: "bg-forest-900/10 text-forest-700 border-forest-600/30",
      dot: "bg-forest-700",
    },
    signal: {
      pill: "bg-signal/15 text-signal-muted border-signal/40",
      dot: "bg-signal",
    },
  };

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 gap-1.5",
    md: "text-xs px-2.5 py-1 gap-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-display font-medium rounded-full border border-solid capitalize select-none leading-none tracking-tight",
        sizeStyles[size],
        variantStyles[variant].pill,
        className
      )}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", variantStyles[variant].dot)}
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export interface DemoBadgeProps {
  className?: string;
  size?: "sm" | "md";
}

/**
 * Mandatory Demo Data Indicator (Section 12 of spec)
 */
export function DemoBadge({ className, size = "sm" }: DemoBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono uppercase tracking-wider rounded-md border border-amber-300/60 bg-amber-50 text-amber-900 font-semibold select-none",
        size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1",
        className
      )}
      title="This record is demonstration data and does not represent an actual transaction"
    >
      <Sparkles className="w-2.5 h-2.5 text-amber-600" />
      <span>Demo data</span>
    </span>
  );
}

