"use client";

import React, { type ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  title?: string;
  children: ReactNode;
  activeCount?: number;
  onClearAll?: () => void;
  className?: string;
}

export function FilterPanel({
  isOpen,
  onToggle,
  title = "Filters",
  children,
  activeCount = 0,
  onClearAll,
  className,
}: FilterPanelProps) {
  return (
    <div className={cn("border border-sage-200 rounded-lg bg-white overflow-hidden shadow-xs", className)}>
      <div className="flex items-center justify-between p-3.5 border-b border-sage-200 bg-sage-50/60">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-2 font-display font-semibold text-xs uppercase tracking-wider text-charcoal-900"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-forest-700" />
          <span>{title}</span>
          {activeCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-forest-700 text-white text-[10px] flex items-center justify-center font-mono">
              {activeCount}
            </span>
          )}
        </button>

        {activeCount > 0 && onClearAll && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-forest-700 hover:underline font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {isOpen && <div className="p-4 space-y-5">{children}</div>}
    </div>
  );
}

