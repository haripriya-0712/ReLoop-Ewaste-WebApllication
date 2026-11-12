"use client";

import React, { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  showCount?: boolean;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      showCount,
      maxLength,
      value,
      defaultValue,
      id,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    const textLength = typeof value === "string" ? value.length : 0;

    return (
      <div className="w-full space-y-1.5 text-left">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="block text-xs font-display font-medium text-charcoal-700 uppercase tracking-wider"
            >
              {label} {required && <span className="text-status-error-text">*</span>}
            </label>
          )}
          {showCount && maxLength && (
            <span className="text-xs text-charcoal-400 font-display">
              {textLength}/{maxLength}
            </span>
          )}
        </div>
        <textarea
          id={textareaId}
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          disabled={disabled}
          rows={props.rows || 3}
          className={cn(
            "w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-colors focus:border-forest-600 focus:outline-none focus:ring-1 focus:ring-forest-600 disabled:bg-sage-50 disabled:cursor-not-allowed resize-y",
            error
              ? "border-status-error-border focus:border-status-error-text focus:ring-status-error-text"
              : "border-sage-200 hover:border-sage-300",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-status-error-text font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-charcoal-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

