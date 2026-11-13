"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Tag,
} from "lucide-react";
import {
  Button,
  RatingGrade,
  DemoBadge,
  CircuitMotif,
  useToast,
} from "@/components/ui";
import {
  getCartItems,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  getCartTotals,
  CartItem,
} from "@/lib/services/cart";

export default function CartPage() {
  const toast = useToast();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totals, setTotals] = useState({ subtotal: 0, itemsCount: 0, savings: 0 });
  const [isClient, setIsClient] = useState(false);

  const refreshCart = () => {
    setCartItems(getCartItems());
    setTotals(getCartTotals());
  };

  useEffect(() => {
    setIsClient(true);
    refreshCart();

    const handleUpdate = () => {
      refreshCart();
    };
    window.addEventListener("reloop_cart_updated", handleUpdate);
    return () => window.removeEventListener("reloop_cart_updated", handleUpdate);
  }, []);

  const handleQuantityChange = (productId: string, newQty: number) => {
    updateCartQuantity(productId, newQty);
    refreshCart();
  };

  const handleRemove = (productId: string, title: string) => {
    removeFromCart(productId);
    refreshCart();
    toast.info("Item Removed", `${title} has been removed from your cart.`);
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to empty your shopping cart?")) {
      clearCart();
      refreshCart();
      toast.info("Cart Cleared", "All items have been removed from your cart.");
    }
  };

  if (!isClient) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <span className="font-mono text-sm text-charcoal-500">Loading your cart...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/store"
            className="inline-flex items-center gap-2 text-sm font-display text-charcoal-600 hover:text-forest-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Refurbished Store
          </Link>
          <div className="flex items-center gap-2">
            <DemoBadge />
            <span className="text-xs font-mono text-charcoal-500">Cart Persistence: LocalStorage</span>
          </div>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-charcoal-900 tracking-tight flex items-center gap-3">
                <ShoppingBag className="w-8 h-8 text-forest-700" />
                Your Shopping Cart
              </h1>
              <p className="text-sm text-charcoal-600 mt-1 font-display">
                Certified refurbished electronics with diagnostic provenance and genuine warranty.
              </p>
            </div>
            {cartItems.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Clear Cart
              </Button>
            )}
          </div>
        </div>

        {cartItems.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-xl border border-dashed border-sage-300 p-12 text-center max-w-2xl mx-auto my-12 shadow-xs">
            <div className="w-20 h-20 rounded-2xl bg-sage-100 border border-sage-200 flex items-center justify-center mx-auto mb-6 text-forest-700">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-display font-bold text-charcoal-900 mb-2">
              Your cart is currently empty
            </h2>
            <p className="text-sm text-charcoal-600 mb-8 max-w-md mx-auto">
              You haven&apos;t added any refurbished laptops, smartphones, or accessories yet. Explore our verified catalog with multi-point diagnostic inspection.
            </p>
            <Link href="/store">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Browse Refurbished Store
              </Button>
            </Link>

            {/* Quick Guarantees in Empty State */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-sage-200 text-left">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-display font-bold text-charcoal-900 block">
                    90-Day Warranty
                  </span>
                  <span className="text-[11px] text-charcoal-500">Full replacement or repair coverage</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Truck className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-display font-bold text-charcoal-900 block">
                    Free Delivery
                  </span>
                  <span className="text-[11px] text-charcoal-500">Eco-cushioned carbon-neutral shipping</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <RotateCcw className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-display font-bold text-charcoal-900 block">
                    7-Day Returns
                  </span>
                  <span className="text-[11px] text-charcoal-500">No questions asked guarantee</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Active Cart Grid */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items Column */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(({ product, quantity }) => {
                const itemTotal = product.selling_price * quantity;
                const originalTotal = (product.original_price || product.selling_price) * quantity;
                const itemSavings = originalTotal - itemTotal;

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl border border-sage-200 p-5 shadow-xs transition-shadow hover:shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row gap-5">
                      {/* Product Thumbnail */}
                      <Link
                        href={`/store/${product.slug}`}
                        className="w-full sm:w-36 h-36 relative rounded-lg overflow-hidden bg-sage-50 border border-sage-200 shrink-0 block group"
                      >
                        <Image
                          src={
                            product.images?.[0] ||
                            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
                          }
                          alt={product.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono uppercase tracking-wider text-charcoal-500 font-bold">
                                  {product.brand}
                                </span>
                                <span className="text-charcoal-300">•</span>
                                <span className="text-[10px] font-mono text-charcoal-500">
                                  {product.model}
                                </span>
                              </div>
                              <Link
                                href={`/store/${product.slug}`}
                                className="font-display font-bold text-charcoal-900 hover:text-forest-700 transition-colors text-base line-clamp-1"
                              >
                                {product.title}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemove(product.id, product.title)}
                              className="text-charcoal-400 hover:text-red-600 transition-colors p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Grade & Warranty Pills */}
                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            <RatingGrade grade={product.condition_grade} size="sm" />
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-forest-700 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                              <ShieldCheck className="w-3 h-3" />
                              {product.warranty_months}-Month Warranty
                            </span>
                          </div>

                          {/* Specs Highlights */}
                          {product.specs && (
                            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-mono text-charcoal-500 mt-2">
                              {Object.entries(product.specs).slice(0, 3).map(([k, v]) => (
                                <span key={k}>
                                  <span className="capitalize">{k}</span>: {String(v)}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Quantity and Price Row */}
                        <div className="flex items-center justify-between gap-4 mt-4 pt-3 border-t border-sage-100">
                          {/* Quantity Selector */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-display text-charcoal-600 mr-1">Qty:</span>
                            <div className="flex items-center border border-sage-300 rounded-md bg-white">
                              <button
                                type="button"
                                onClick={() => handleQuantityChange(product.id, quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-charcoal-600 hover:text-forest-700 hover:bg-sage-50 transition-colors"
                                title="Decrease"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-mono font-bold text-charcoal-900">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleQuantityChange(product.id, quantity + 1)}
                                disabled={quantity >= (product.inventory_count || 10)}
                                className="w-7 h-7 flex items-center justify-center text-charcoal-600 hover:text-forest-700 hover:bg-sage-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Increase"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Line Pricing */}
                          <div className="text-right">
                            <div className="flex items-baseline justify-end gap-2">
                              {product.original_price && product.original_price > product.selling_price && (
                                <span className="text-xs font-mono text-charcoal-400 line-through">
                                  ₹{originalTotal.toLocaleString("en-IN")}
                                </span>
                              )}
                              <span className="text-lg font-mono font-bold text-forest-900">
                                ₹{itemTotal.toLocaleString("en-IN")}
                              </span>
                            </div>
                            {itemSavings > 0 && (
                              <span className="text-[10px] font-mono font-semibold text-emerald-600 block">
                                Save ₹{itemSavings.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Trust Box */}
              <div className="bg-sage-50 rounded-xl border border-sage-200 p-4 flex items-center gap-3 text-xs text-charcoal-700">
                <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0" />
                <span>
                  <strong>Full Refurbishment Provenance:</strong> Every item in your cart has passed comprehensive hardware diagnostics, component replacements, and multi-point QC approval.
                </span>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs sticky top-28 space-y-6">
                <div>
                  <h2 className="text-lg font-display font-bold text-charcoal-900">
                    Order Summary
                  </h2>
                  <p className="text-xs text-charcoal-500 mt-0.5">
                    {totals.itemsCount} {totals.itemsCount === 1 ? "item" : "items"} in cart
                  </p>
                </div>

                {/* Breakdown List */}
                <div className="space-y-3 text-sm border-t border-b border-sage-200 py-4 font-display">
                  <div className="flex justify-between text-charcoal-600">
                    <span>Items Subtotal</span>
                    <span className="font-mono text-charcoal-900">
                      ₹{totals.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {totals.savings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        Refurbished Savings
                      </span>
                      <span className="font-mono font-bold">
                        -₹{totals.savings.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-charcoal-600">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-forest-700" />
                      Certified Eco-Shipping
                    </span>
                    <span className="font-mono text-emerald-700 font-bold">
                      FREE
                    </span>
                  </div>

                  <div className="flex justify-between text-charcoal-600">
                    <span>Applicable GST (18%)</span>
                    <span className="font-mono text-charcoal-500 text-xs">
                      Included in Price
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-base font-display font-bold text-charcoal-900 block">
                      Total Payable
                    </span>
                    <span className="text-[11px] text-charcoal-500">
                      All taxes and charges included
                    </span>
                  </div>
                  <span className="text-2xl font-mono font-bold text-forest-900">
                    ₹{totals.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Checkout CTA */}
                <Link href="/checkout" className="block w-full">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full justify-center shadow-sm"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                  >
                    Proceed to Checkout
                  </Button>
                </Link>

                {/* Demo Notice */}
                <div className="bg-sage-50 border border-sage-200 rounded-lg p-3 text-[11px] text-charcoal-600 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-forest-900">
                    <Sparkles className="w-3.5 h-3.5 text-forest-700" />
                    Demo Environment Checkout
                  </div>
                  <p>
                    Orders placed in demo mode will generate real tracking entries with <code className="font-mono bg-sage-200/60 px-1 rounded text-[10px]">is_demo: true</code> and simulate fulfillment without credit card charges.
                  </p>
                </div>

                {/* Guarantees */}
                <div className="pt-2 border-t border-sage-100 space-y-2 text-xs text-charcoal-600">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>90-Day ReLoop Warranty included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>7-Day Hassle-Free Returns</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>Carbon-neutral doorstep delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

