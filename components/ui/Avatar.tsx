"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string | null;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  status?: "online" | "offline" | "busy";
  role?: string;
  className?: string;
}

export function Avatar({
  src,
  name,
  size = "md",
  status,
  role,
  className,
}: AvatarProps) {
  const [imageError, setImageError] = useState(false);

  const initials = name
    ? name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  const sizeStyles = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-14 h-14 text-base",
  };

  const statusColors = {
    online: "bg-status-success-text",
    offline: "bg-charcoal-400",
    busy: "bg-status-error-text",
  };

  return (
    <div className="relative inline-block select-none">
      <div
        className={cn(
          "rounded-full border border-sage-300 bg-sage-100 text-forest-900 font-display font-semibold flex items-center justify-center overflow-hidden flex-shrink-0",
          sizeStyles[size],
          className
        )}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white",
            statusColors[status]
          )}
        />
      )}
    </div>
  );
}

