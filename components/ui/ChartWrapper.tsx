"use client";

import React, { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DataCard } from "./DataCard";
import { DemoBadge } from "./StatusPill";

export interface ChartWrapperProps {
  title: string;
  subtitle?: string;
  timeRangeOptions?: string[];
  selectedRange?: string;
  onRangeChange?: (range: string) => void;
  children: ReactNode;
  legend?: { label: string; color: string }[];
  isDemo?: boolean;
  action?: ReactNode;
  className?: string;
}

export function ChartWrapper({
  title,
  subtitle,
  timeRangeOptions,
  selectedRange,
  onRangeChange,
  children,
  legend,
  isDemo = false,
  action,
  className,
}: ChartWrapperProps) {
  return (
    <DataCard className={cn("flex flex-col space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sage-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-display font-semibold text-sm sm:text-base text-charcoal-900 tracking-tight">
              {title}
            </h4>
            {isDemo && <DemoBadge />}
          </div>
          {subtitle && <p className="text-xs text-charcoal-500 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2">
          {timeRangeOptions && onRangeChange && (
            <div className="inline-flex rounded-md bg-sage-100 p-0.5 border border-sage-200">
              {timeRangeOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onRangeChange(opt)}
                  className={cn(
                    "px-2.5 py-1 text-xs font-display font-medium rounded transition-colors",
                    selectedRange === opt
                      ? "bg-white text-forest-900 shadow-xs font-semibold"
                      : "text-charcoal-600 hover:text-charcoal-900"
                  )}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
          {action}
        </div>
      </div>

      {/* Main chart content */}
      <div className="w-full min-h-[220px] flex items-center justify-center">
        {children}
      </div>

      {/* Legend */}
      {legend && legend.length > 0 && (
        <div className="flex items-center justify-center gap-4 pt-2 border-t border-sage-100 text-xs text-charcoal-600">
          {legend.map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </DataCard>
  );
}

