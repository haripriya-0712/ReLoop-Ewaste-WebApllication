"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface CircuitMotifProps {
  className?: string;
  variant?: "corner" | "trace" | "chip";
  strokeColor?: string;
}

export function CircuitMotif({
  className,
  variant = "trace",
  strokeColor = "currentColor",
}: CircuitMotifProps) {
  if (variant === "corner") {
    return (
      <svg
        className={cn("pointer-events-none opacity-20", className)}
        width="160"
        height="160"
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 20 H60 L80 40 V120 L100 140 H160"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="20" r="3" fill={strokeColor} />
        <circle cx="100" cy="140" r="3" fill={strokeColor} />
        <path
          d="M0 60 H40 L60 80 V160"
          stroke={strokeColor}
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="40" cy="60" r="2.5" fill={strokeColor} />
      </svg>
    );
  }

  if (variant === "chip") {
    return (
      <svg
        className={cn("pointer-events-none opacity-20", className)}
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="30" y="30" width="60" height="60" rx="4" stroke={strokeColor} strokeWidth="1.5" />
        {/* Pins */}
        <path d="M40 30 V15 M60 30 V15 M80 30 V15" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M40 90 V105 M60 90 V105 M80 90 V105" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 40 H15 M30 60 H15 M30 80 H15" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M90 40 H105 M90 60 H105 M90 80 H105" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="45" cy="45" r="3" fill={strokeColor} />
      </svg>
    );
  }

  return (
    <svg
      className={cn("pointer-events-none opacity-15", className)}
      width="240"
      height="80"
      viewBox="0 0 240 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 40 H80 L110 10 H180 L200 30 H240"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="80" cy="40" r="3" fill={strokeColor} />
      <circle cx="180" cy="10" r="3" fill={strokeColor} />
      <circle cx="240" cy="30" r="3" fill={strokeColor} />
      <path
        d="M20 70 H90 L120 40 H160"
        stroke={strokeColor}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <circle cx="90" cy="70" r="2.5" fill={strokeColor} />
    </svg>
  );
}

