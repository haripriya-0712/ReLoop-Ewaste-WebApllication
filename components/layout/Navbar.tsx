"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  User,
  Recycle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { getCartTotals } from "@/lib/services/cart";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Sync cart badge count
    setCartCount(getCartTotals().itemsCount);
    const handleCartSync = () => {
      setCartCount(getCartTotals().itemsCount);
    };
    window.addEventListener("reloop_cart_updated", handleCartSync);
    return () => window.removeEventListener("reloop_cart_updated", handleCartSync);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Nav fade-down on mount
  useEffect(() => {
    if (!navRef.current) return;
    const reduced = prefersReducedMotion();
    if (reduced) return;

    gsap.fromTo(
      navRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  }, []);

  const navLinks = [
    { label: "Give E-Waste", href: "/give-ewaste", highlight: true },
    { label: "Refurbished Store", href: "/store" },
    { label: "Track Pickup", href: "/track" },
    { label: "Vendor Portal", href: "/vendor-portal" },
    { label: "EcoGuide AI", href: "/ecoguide" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Demo Mode Banner */}
      <div className="bg-forest-900 text-sage-200 text-xs py-1.5 px-4 text-center border-b border-forest-800 flex items-center justify-center gap-2 font-display">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal animate-pulse" />
        <span>Demo Environment Active</span>
        <span className="text-sage-400 font-mono text-[11px] hidden sm:inline">
          — Real inspection outcomes & no simulated statistics
        </span>
      </div>

      {/* Main Navbar */}
      <nav
        ref={navRef}
        className={cn(
          "sticky top-0 z-40 transition-all duration-200 w-full",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-sage-200"
            : "bg-offwhite/90 backdrop-blur-xs border-b border-sage-200/50"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-forest-700 flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105 border border-forest-800">
              {/* Loop / Circuit Arrow Icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 21h5v-5" />
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-bold text-xl tracking-tight text-forest-900 leading-none">
                ReLoop
              </span>
              <span className="text-[10px] font-display uppercase tracking-widest text-charcoal-500 font-semibold mt-1">
                Circular Electronics
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-display font-medium transition-colors relative py-1 select-none",
                    isActive
                      ? "text-forest-900 font-bold"
                      : "text-charcoal-700 hover:text-forest-700",
                    link.highlight && "text-forest-700 font-semibold"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-forest-700 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Cart Button */}
            <Link
              href="/store/cart"
              className="p-2.5 rounded-md text-charcoal-700 hover:text-forest-900 hover:bg-sage-100 transition-colors relative"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-forest-700 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Login / Auth */}
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>

            {/* Primary Action Button */}
            <Link href="/give-ewaste">
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Give E-Waste
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/store/cart"
              className="p-2 text-charcoal-700 hover:text-forest-900 relative"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[14px] h-3.5 px-0.5 rounded-full bg-forest-700 text-white text-[9px] font-mono flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-charcoal-700 hover:bg-sage-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-sage-200 bg-white px-5 py-6 space-y-4 shadow-lg animate-in slide-in-from-top-3">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-3 py-2.5 rounded-md text-sm font-display font-medium transition-colors",
                      isActive
                        ? "bg-forest-700 text-white font-semibold"
                        : "text-charcoal-700 hover:bg-sage-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-4 border-t border-sage-200 flex flex-col gap-2.5">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <Button variant="outline" size="md" className="w-full justify-center">
                  Sign In / Register
                </Button>
              </Link>
              <Link href="/give-ewaste" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <Button variant="primary" size="md" className="w-full justify-center">
                  Give E-Waste Now
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

