"use client";

import React from "react";
import { ShieldCheck, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ConditionGrade = "A" | "B" | "C" | "D" | "parts";

export interface RatingGradeProps {
  grade: ConditionGrade | string;
  showDescription?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const GRADE_INFO: Record<string, { label: string; desc: string; badge: string }> = {
  A: {
    label: "Grade A — Pristine",
    desc: "Flawless condition, zero scratches, fully tested with genuine components.",
    badge: "bg-forest-900 text-white border-forest-950",
  },
  B: {
    label: "Grade B — Very Good",
    desc: "Light cosmetic wear not visible at arm's length, 100% functional, tested battery.",
    badge: "bg-forest-700 text-white border-forest-800",
  },
  C: {
    label: "Grade C — Fair",
    desc: "Moderate scratches or scuffs, fully operational and backed by warranty.",
    badge: "bg-sage-100 text-charcoal-800 border-sage-300",
  },
  D: {
    label: "Grade D — Heavy Wear",
    desc: "Noticeable casing defects, fully functioning internals.",
    badge: "bg-amber-100 text-amber-900 border-amber-300",
  },
  parts: {
    label: "Parts Only",
    desc: "Non-functional device sold for component harvesting and repair shops.",
    badge: "bg-charcoal-800 text-sage-200 border-charcoal-900",
  },
};

export function RatingGrade({
  grade,
  showDescription = false,
  size = "md",
  className,
}: RatingGradeProps) {
  const normalizedKey = grade.toUpperCase().replace("GRADE ", "");
  const info = GRADE_INFO[normalizedKey] || GRADE_INFO[grade.toLowerCase()] || {
    label: `Grade ${grade}`,
    desc: "Inspected device condition.",
    badge: "bg-sage-100 text-charcoal-800 border-sage-300",
  };

  const sizes = {
    sm: "text-[11px] px-2 py-0.5",
    md: "text-xs px-2.5 py-1",
    lg: "text-sm px-3.5 py-1.5",
  };

  return (
    <div className={cn("inline-flex flex-col gap-1", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-display font-semibold rounded-md border select-none tracking-tight",
          sizes[size],
          info.badge
        )}
      >
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>{info.label}</span>
      </span>
      {showDescription && (
        <p className="text-xs text-charcoal-600 leading-relaxed max-w-xs">
          {info.desc}
        </p>
      )}
    </div>
  );
}

