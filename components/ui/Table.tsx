"use client";

import React, { useState, type ReactNode } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { Pagination } from "./Pagination";
import { EmptyState } from "./EmptyState";

export interface Column<T> {
  key: string;
  header: string;
  render?: (item: T, index: number) => ReactNode;
  sortable?: boolean;
  className?: string;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  pageSize?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
  onRowClick?: (item: T) => void;
}

export function Table<T extends Record<string, any>>({
  data,
  columns,
  keyExtractor,
  pageSize = 10,
  emptyTitle = "No records found",
  emptyDescription = "There are currently no items matching your criteria.",
  className,
  onRowClick,
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else {
        setSortKey(null);
        setSortDirection("asc");
      }
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA === valB) return 0;
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;
      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      return sortDirection === "asc" ? 1 : -1;
    });
  }, [data, sortKey, sortDirection]);

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  if (data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className={cn("w-full space-y-3", className)}>
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-sage-200 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-sage-50/70 border-b border-sage-200">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={cn(
                    "px-4 py-3 text-xs font-display font-semibold uppercase tracking-wider text-charcoal-700 select-none",
                    col.sortable && "cursor-pointer hover:text-forest-900",
                    col.className
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.header}</span>
                    {col.sortable && (
                      <span className="text-charcoal-400">
                        {sortKey === col.key ? (
                          sortDirection === "asc" ? (
                            <ChevronUp className="w-3.5 h-3.5 text-forest-700" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-forest-700" />
                          )
                        ) : (
                          <ChevronsUpDown className="w-3.5 h-3.5 opacity-40" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-sage-100">
            {paginatedData.map((item, rowIdx) => {
              const rowKey = keyExtractor(item);
              return (
                <tr
                  key={rowKey}
                  onClick={() => onRowClick && onRowClick(item)}
                  className={cn(
                    "transition-colors hover:bg-sage-50/50",
                    onRowClick && "cursor-pointer"
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={`${rowKey}-${col.key}`}
                      className={cn("px-4 py-3.5 text-charcoal-800 text-sm", col.className)}
                    >
                      {col.render
                        ? col.render(item, (currentPage - 1) * pageSize + rowIdx)
                        : item[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View (Section 4.6) */}
      <div className="md:hidden space-y-3">
        {paginatedData.map((item, rowIdx) => {
          const rowKey = keyExtractor(item);
          return (
            <div
              key={rowKey}
              onClick={() => onRowClick && onRowClick(item)}
              className={cn(
                "rounded-lg border border-sage-200 bg-white p-4 shadow-xs space-y-2.5",
                onRowClick && "active:bg-sage-50 cursor-pointer"
              )}
            >
              {columns.map((col) => (
                <div
                  key={`${rowKey}-${col.key}`}
                  className="flex items-start justify-between text-xs gap-3 border-b border-sage-100 pb-1.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-display font-medium text-charcoal-500 uppercase tracking-wider">
                    {col.header}
                  </span>
                  <div className="text-right text-charcoal-900 font-medium">
                    {col.render
                      ? col.render(item, (currentPage - 1) * pageSize + rowIdx)
                      : item[col.key]}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

