"use client";

import React, { forwardRef, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, error, id, disabled, checked, ...props }, ref) => {
    const inputId = id || (typeof label === "string" ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col space-y-1">
        <label
          htmlFor={inputId}
          className={cn(
            "group inline-flex items-start gap-2.5 cursor-pointer select-none",
            disabled && "cursor-not-allowed opacity-60"
          )}
        >
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              id={inputId}
              ref={ref}
              type="checkbox"
              checked={checked}
              disabled={disabled}
              className="peer sr-only"
              {...props}
            />
            <div
              className={cn(
                "w-4 h-4 rounded border transition-all duration-150 flex items-center justify-center",
                "border-sage-300 bg-white group-hover:border-forest-600",
                "peer-checked:bg-forest-700 peer-checked:border-forest-700",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-forest-500 peer-focus-visible:ring-offset-1",
                error && "border-status-error-border"
              )}
            >
              <Check className="w-3 h-3 text-white stroke-[3] opacity-0 peer-checked:opacity-100 transition-opacity" />
            </div>
          </div>
          {(label || description) && (
            <div className="flex flex-col text-left">
              {label && (
                <span className="text-sm font-medium text-charcoal-900 leading-tight">
                  {label}
                </span>
              )}
              {description && (
                <span className="text-xs text-charcoal-500 mt-0.5">{description}</span>
              )}
            </div>
          )}
        </label>
        {error && <p className="text-xs text-status-error-text pl-6">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

