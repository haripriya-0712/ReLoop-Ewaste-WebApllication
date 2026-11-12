"use client";

import React, { useRef, type ChangeEvent } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  onClear?: () => void;
  className?: string;
  shortcutBadge?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search electronics, models, categories…",
  onClear,
  className,
  shortcutBadge = "/",
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={cn("relative flex items-center w-full max-w-md", className)}>
      <Search className="absolute left-3.5 w-4 h-4 text-charcoal-400 pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-sage-200 bg-white pl-10 pr-16 py-2 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-600 focus:outline-none focus:ring-1 focus:ring-forest-600 transition-colors shadow-xs"
      />
      <div className="absolute right-3 flex items-center gap-1.5">
        {value ? (
          <button
            type="button"
            onClick={() => {
              onChange("");
              if (onClear) onClear();
              inputRef.current?.focus();
            }}
            className="p-1 text-charcoal-400 hover:text-charcoal-700 rounded transition-colors"
            title="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : shortcutBadge ? (
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-charcoal-400 bg-sage-100 rounded border border-sage-200">
            {shortcutBadge}
          </kbd>
        ) : null}
      </div>
    </div>
  );
}
