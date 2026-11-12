"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap, prefersReducedMotion } from "./gsap";

interface UseRevealOptions {
  delay?: number;
  duration?: number;
  y?: number;
  stagger?: number;
  selector?: string;
}

export function useReveal<T extends HTMLElement = HTMLElement>(
  options: UseRevealOptions = {}
): RefObject<T> {
  const containerRef = useRef<T>(null);
  const { delay = 0.1, duration = 0.8, y = 24, stagger = 0.08, selector } = options;

  useEffect(() => {
    if (!containerRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const targets = selector
        ? containerRef.current!.querySelectorAll(selector)
        : containerRef.current;

      if (reduced) {
        gsap.fromTo(
          targets,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, delay, ease: "power2.out" }
        );
      } else {
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            stagger: selector ? stagger : 0,
            ease: "power3.out",
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay, duration, y, stagger, selector]);

  return containerRef;
}

