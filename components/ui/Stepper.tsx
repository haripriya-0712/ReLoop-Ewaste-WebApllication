"use client";

import React, { type ReactNode } from "react";
import { Check, Clock, AlertTriangle, XCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StepItem {
  id: string | number;
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number; // 0-indexed
  className?: string;
  onStepClick?: (index: number) => void;
}

export function Stepper({ steps, currentStep, className, onStepClick }: StepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const isDone = idx < currentStep;
          const isCurrent = idx === currentStep;
          const isPending = idx > currentStep;

          return (
            <React.Fragment key={step.id}>
              <div
                onClick={() => onStepClick && isDone && onStepClick(idx)}
                className={cn(
                  "flex items-center gap-3",
                  onStepClick && isDone ? "cursor-pointer" : "cursor-default"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-semibold transition-all duration-200",
                    isDone && "bg-forest-700 text-white",
                    isCurrent && "border-2 border-forest-700 bg-white text-forest-700 shadow-sm",
                    isPending && "bg-sage-100 text-charcoal-400 border border-sage-200"
                  )}
                >
                  {isDone ? <Check className="w-4 h-4 stroke-[2.5]" /> : idx + 1}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span
                    className={cn(
                      "text-xs font-display font-medium uppercase tracking-wider",
                      isCurrent ? "text-forest-900 font-bold" : isDone ? "text-charcoal-800" : "text-charcoal-400"
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className="text-[11px] text-charcoal-500">{step.description}</span>
                  )}
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 mx-3 transition-colors",
                    idx < currentStep ? "bg-forest-700" : "bg-sage-200"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export interface TimelineEvent {
  id: string;
  title: string;
  timestamp: string;
  description?: string;
  status?: "completed" | "current" | "pending" | "failed" | "cancelled";
  actor?: string;
  badge?: ReactNode;
}

export interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export function Timeline({ events, className }: TimelineProps) {
  return (
    <div className={cn("relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-sage-200", className)}>
      {events.map((evt, idx) => {
        const isCurrent = evt.status === "current";
        const isCompleted = evt.status === "completed";
        const isFailed = evt.status === "failed";
        const isCancelled = evt.status === "cancelled";

        return (
          <div key={evt.id || idx} className="relative group">
            {/* Timeline icon dot */}
            <div
              className={cn(
                "absolute -left-6 top-1 w-5 h-5 rounded-full flex items-center justify-center -translate-x-1/2 bg-white border-2 transition-all",
                isCompleted && "border-forest-700 bg-forest-700 text-white",
                isCurrent && "border-forest-600 bg-forest-50 text-forest-700 animate-pulse",
                isFailed && "border-status-error-text bg-status-error-bg text-status-error-text",
                isCancelled && "border-charcoal-400 bg-charcoal-100 text-charcoal-500",
                !evt.status && "border-sage-300 bg-white"
              )}
            >
              {isCompleted ? (
                <Check className="w-3 h-3 stroke-[3]" />
              ) : isFailed ? (
                <AlertTriangle className="w-3 h-3 stroke-[2.5]" />
              ) : isCancelled ? (
                <XCircle className="w-3 h-3" />
              ) : (
                <Clock className="w-2.5 h-2.5" />
              )}
            </div>

            {/* Event Content */}
            <div className="bg-white border border-sage-200 rounded-lg p-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h4 className="font-display font-semibold text-sm text-charcoal-900">
                    {evt.title}
                  </h4>
                  {evt.badge}
                </div>
                <time className="text-xs text-charcoal-500 font-mono">
                  {evt.timestamp}
                </time>
              </div>

              {evt.description && (
                <p className="text-xs text-charcoal-600 mt-1.5 leading-relaxed">
                  {evt.description}
                </p>
              )}

              {evt.actor && (
                <div className="text-[11px] text-charcoal-400 mt-2 font-mono">
                  Updated by: <span className="text-charcoal-600">{evt.actor}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

