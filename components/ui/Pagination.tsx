"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-between gap-4 py-3 text-xs select-none", className)}>
      <span className="text-charcoal-500">
        Page <span className="font-semibold text-charcoal-900">{currentPage}</span> of{" "}
        <span className="font-semibold text-charcoal-900">{totalPages}</span>
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-1.5 rounded-md border border-sage-200 bg-white text-charcoal-700 hover:bg-sage-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter(
            (p) =>
              p === 1 ||
              p === totalPages ||
              (p >= currentPage - 1 && p <= currentPage + 1)
          )
          .map((page, idx, arr) => {
            const prev = arr[idx - 1];
            const showEllipsis = prev && page - prev > 1;

            return (
              <React.Fragment key={page}>
                {showEllipsis && <span className="px-1 text-charcoal-400">…</span>}
                <button
                  type="button"
                  onClick={() => onPageChange(page)}
                  className={cn(
                    "min-w-[28px] h-7 px-2 rounded-md font-display font-medium text-xs transition-colors",
                    page === currentPage
                      ? "bg-forest-700 text-white font-semibold"
                      : "border border-sage-200 bg-white text-charcoal-700 hover:bg-sage-50"
                  )}
                >
                  {page}
                </button>
              </React.Fragment>
            );
          })}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-1.5 rounded-md border border-sage-200 bg-white text-charcoal-700 hover:bg-sage-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

