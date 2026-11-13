"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Printer,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  MapPin,
  Clock,
  Phone,
} from "lucide-react";
import {
  Button,
  RatingGrade,
  DemoBadge,
  CircuitMotif,
} from "@/components/ui";
import { getCustomerOrders, PlacedOrder } from "@/lib/services/cart";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    const orders = getCustomerOrders();
    if (orderId) {
      const found = orders.find((o) => o.orderNumber === orderId);
      if (found) {
        setOrder(found);
        return;
      }
    }
    // Fallback to most recent order if not found by exact ID
    if (orders.length > 0) {
      setOrder(orders[0]);
    }
  }, [orderId]);

  // Delivery estimation: 3 business days from now
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDelivery = deliveryDate.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-offwhite py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Success Header Banner */}
        <div className="bg-white rounded-2xl border border-sage-200 p-8 sm:p-10 text-center shadow-xs relative overflow-hidden">
          <CircuitMotif variant="corner" className="top-0 right-0 opacity-20" />

          {/* Success Check Icon */}
          <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="inline-flex items-center gap-2 mb-3">
            <DemoBadge />
            <span className="text-xs font-mono bg-forest-50 text-forest-800 px-2.5 py-0.5 rounded-full border border-forest-200 font-semibold">
              is_demo = true • Simulated Order
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 tracking-tight">
            Order Confirmed & Certified!
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 mt-2 max-w-xl mx-auto font-display">
            Thank you for participating in the circular electronics loop. Your certified refurbished order has been scheduled for dispatch.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="bg-sage-50 border border-sage-200 rounded-lg px-4 py-2 font-mono text-sm text-charcoal-900">
              <span className="text-charcoal-500 text-xs block">Order Reference</span>
              <strong>{order?.orderNumber || orderId || "RL-ORD-2026-8812"}</strong>
            </div>

            <div className="bg-sage-50 border border-sage-200 rounded-lg px-4 py-2 font-mono text-sm text-charcoal-900">
              <span className="text-charcoal-500 text-xs block">Estimated Delivery</span>
              <strong className="text-forest-800 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" />
                {formattedDelivery}
              </strong>
            </div>
          </div>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Shipping Coordinates */}
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-forest-800 font-display font-bold text-sm">
              <MapPin className="w-4 h-4" />
              <h3>Shipping Destination</h3>
            </div>
            <div className="text-xs text-charcoal-700 space-y-1 font-display">
              <p className="font-bold text-charcoal-900 text-sm">
                {order?.customerName || "Ananya Sharma"}
              </p>
              <p>{order?.shippingAddress.street || "#42/1, 100 Feet Road, Indiranagar"}</p>
              {order?.shippingAddress.suite && <p>{order.shippingAddress.suite}</p>}
              <p>
                {order?.shippingAddress.city || "Bengaluru"},{" "}
                {order?.shippingAddress.state || "Karnataka"}{" "}
                {order?.shippingAddress.postalCode || "560038"}
              </p>
              <p className="text-charcoal-500 pt-1 flex items-center gap-1.5 font-mono">
                <Phone className="w-3 h-3 text-forest-700" />
                {order?.phone || "+91 98765 43210"}
              </p>
            </div>
          </div>

          {/* Payment & Status */}
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-forest-800 font-display font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <h3>Payment & Transit</h3>
            </div>
            <div className="text-xs text-charcoal-700 space-y-2 font-display">
              <div>
                <span className="text-charcoal-400 block text-[11px]">Payment Mode</span>
                <span className="font-mono font-bold text-forest-900 uppercase">
                  {order?.paymentMethod || "UPI"} (Demo Sandbox)
                </span>
              </div>
              <div>
                <span className="text-charcoal-400 block text-[11px]">Payment Status</span>
                <span className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                  <CheckCircle2 className="w-3 h-3" />
                  PAID (Simulated)
                </span>
              </div>
              <div>
                <span className="text-charcoal-400 block text-[11px]">Carbon Offset</span>
                <span className="text-[11px] font-mono text-emerald-700">
                  100% Carbon-Neutral Packaging
                </span>
              </div>
            </div>
          </div>

          {/* Warranty & Guarantee */}
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-forest-800 font-display font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <h3>Certified Protection</h3>
            </div>
            <ul className="text-xs text-charcoal-600 space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                <span>90-Day Hardware Replacement Warranty</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                <span>7-Day Return / Refund Policy</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0 mt-0.5" />
                <span>Diagnostic Bench Log Certificate Enclosed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Order Items Table */}
        <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-sage-200">
            <h2 className="text-lg font-display font-bold text-charcoal-900">
              Purchased Electronics
            </h2>
            <span className="text-xs font-mono text-charcoal-500">
              {order?.items.length || 1} {(order?.items.length || 1) === 1 ? "Unit" : "Units"}
            </span>
          </div>

          <div className="divide-y divide-sage-100">
            {(order?.items || []).map(({ product, quantity }) => (
              <div key={product.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-sage-50 border border-sage-200 relative shrink-0">
                    <Image
                      src={
                        product.images?.[0] ||
                        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
                      }
                      alt={product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <RatingGrade grade={product.condition_grade} size="sm" />
                      <span className="text-[11px] font-mono text-charcoal-500">
                        {product.brand} {product.model}
                      </span>
                    </div>
                    <Link
                      href={`/store/${product.slug}`}
                      className="text-sm font-display font-bold text-charcoal-900 hover:text-forest-700 transition-colors"
                    >
                      {product.title}
                    </Link>
                    <p className="text-xs text-charcoal-500 font-mono mt-0.5">
                      Qty: {quantity} • Warranty: {product.warranty_months} Months
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-sm text-forest-900">
                    ₹{(product.selling_price * quantity).toLocaleString("en-IN")}
                  </div>
                  <span className="text-[10px] text-charcoal-400 font-mono">
                    ₹{product.selling_price.toLocaleString("en-IN")} / unit
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="border-t border-sage-200 pt-4 space-y-2 max-w-xs ml-auto text-sm font-display">
            <div className="flex justify-between text-charcoal-600">
              <span>Subtotal:</span>
              <span className="font-mono text-charcoal-900">
                ₹{(order?.subtotal || 28999).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between text-charcoal-600">
              <span>Eco-Shipping:</span>
              <span className="font-mono text-emerald-700 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-charcoal-600">
              <span>GST (18% Included):</span>
              <span className="font-mono text-charcoal-500 text-xs">
                ₹{Math.round(((order?.subtotal || 28999) * 0.18) / 1.18).toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between border-t border-sage-200 pt-2 font-bold text-base text-charcoal-900">
              <span>Total Paid:</span>
              <span className="font-mono text-forest-900">
                ₹{(order?.subtotal || 28999).toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <Button
            variant="outline"
            size="md"
            onClick={handlePrint}
            leftIcon={<Printer className="w-4 h-4" />}
          >
            Print Demo Invoice
          </Button>

          <div className="flex items-center gap-3">
            <Link href="/store">
              <Button variant="secondary" size="md">
                Continue Shopping
              </Button>
            </Link>
            <Link href="/track">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Track Live Logistics
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-24 text-center">
          <span className="font-mono text-sm text-charcoal-500">Loading order receipt...</span>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}

