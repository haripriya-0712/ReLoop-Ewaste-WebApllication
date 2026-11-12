"use client";

import React, { type ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./StatusPill";

export interface DataCardProps {
  children: ReactNode;
  variant?: "default" | "dark" | "soft" | "bordered";
  hoverEffect?: boolean;
  className?: string;
  onClick?: () => void;
}

export function DataCard({
  children,
  variant = "default",
  hoverEffect = false,
  className,
  onClick,
}: DataCardProps) {
  const variantStyles = {
    default: "bg-white border border-sage-200 text-charcoal-900 shadow-sm",
    dark: "bg-forest-900 border border-forest-800 text-white",
    soft: "bg-sage-100/60 border border-sage-200 text-charcoal-900",
    bordered: "bg-transparent border border-sage-300 text-charcoal-900",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-xl p-5 transition-all duration-200",
        variantStyles[variant],
        hoverEffect && "hover:shadow-md hover:-translate-y-0.5 hover:border-forest-600/40 cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

export interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  trend?: {
    value: string | number;
    direction: "up" | "down" | "neutral";
  };
  icon?: ReactNode;
  isDemo?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  sublabel,
  trend,
  icon,
  isDemo = false,
  className,
}: StatCardProps) {
  return (
    <DataCard className={cn("relative flex flex-col justify-between overflow-hidden", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-display uppercase tracking-wider text-charcoal-500 font-medium">
          {label}
        </span>
        <div className="flex items-center gap-2">
          {isDemo && <DemoBadge />}
          {icon && <div className="text-forest-700 p-2 rounded-lg bg-sage-100">{icon}</div>}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 tracking-tight">
          {value}
        </div>

        {(sublabel || trend) && (
          <div className="mt-2 flex items-center gap-2 text-xs text-charcoal-500">
            {trend && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 font-medium",
                  trend.direction === "up" && "text-status-success-text",
                  trend.direction === "down" && "text-status-error-text"
                )}
              >
                {trend.direction === "up" ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : trend.direction === "down" ? (
                  <TrendingDown className="w-3.5 h-3.5" />
                ) : null}
                {trend.value}
              </span>
            )}
            {sublabel && <span>{sublabel}</span>}
          </div>
        )}
      </div>
    </DataCard>
  );
}

