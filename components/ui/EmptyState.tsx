"use client";

import React, { type ReactNode } from "react";
import { Inbox, AlertOctagon, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-xl border border-dashed border-sage-300 bg-sage-50/50",
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-sage-100 border border-sage-200 flex items-center justify-center text-forest-700 mb-4">
        {icon || <Inbox className="w-6 h-6 stroke-[1.5]" />}
      </div>
      <h3 className="font-display font-semibold text-base text-charcoal-900 tracking-tight">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-sm leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-status-error-border bg-status-error-bg/30 p-6 text-left flex items-start gap-4",
        className
      )}
    >
      <div className="p-2 rounded-lg bg-status-error-bg text-status-error-text flex-shrink-0">
        <AlertOctagon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h4 className="font-display font-semibold text-sm text-status-error-text">
          {title}
        </h4>
        <p className="text-xs text-charcoal-700 mt-1 leading-relaxed">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-display font-semibold text-status-error-text hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Try again</span>
          </button>
        )}
      </div>
    </div>
  );
}

