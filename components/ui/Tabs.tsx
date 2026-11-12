"use client";

import React, { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  variant?: "underline" | "pill" | "subtle";
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  className,
  variant = "underline",
}: TabsProps) {
  if (variant === "pill") {
    return (
      <div className={cn("inline-flex p-1 rounded-lg bg-sage-100 border border-sage-200/60", className)}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              disabled={tab.disabled}
              onClick={() => onChange(tab.id)}
              className={cn(
                "px-3.5 py-1.5 text-xs font-display font-medium rounded-md transition-all duration-150 flex items-center gap-1.5 select-none",
                isActive
                  ? "bg-white text-forest-900 shadow-sm font-semibold"
                  : "text-charcoal-600 hover:text-charcoal-900",
                tab.disabled && "opacity-40 cursor-not-allowed"
              )}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" && (
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full font-mono font-medium",
                    isActive ? "bg-sage-100 text-forest-700" : "bg-sage-200 text-charcoal-600"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("border-b border-sage-200 flex gap-6 overflow-x-auto no-scrollbar", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative pb-3 text-sm font-display font-medium transition-colors flex items-center gap-2 whitespace-nowrap select-none",
              isActive ? "text-forest-900 font-semibold" : "text-charcoal-500 hover:text-charcoal-800",
              tab.disabled && "opacity-40 cursor-not-allowed"
            )}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full font-mono",
                  isActive ? "bg-forest-700 text-white" : "bg-sage-100 text-charcoal-600"
                )}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <div className="absolute bottom-0 inset-x-0 h-0.5 bg-forest-700 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}

