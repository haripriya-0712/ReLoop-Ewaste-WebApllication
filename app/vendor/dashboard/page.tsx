"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Cpu,
  Layers,
  FileText,
  ShoppingBag,
  Building2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Printer,
  X,
  AlertTriangle,
  Info,
  DollarSign,
  Package,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  Table,
  DemoBadge,
  Input,
  Modal,
  useToast,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getStoredBulkLots,
  getStoredQuotations,
  getStoredOrders,
  getStoredInvoices,
  submitVendorQuotation,
  placeVendorOrder,
  CURRENT_VENDOR_PROFILE,
  VendorInvoice,
} from "@/lib/services/vendor";
import { BulkLot, VendorQuotation, VendorOrder } from "@/types/database";

export default function VendorDashboardPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [activeTab, setActiveTab] = useState<"lots" | "quotations" | "orders" | "invoices" | "profile">("lots");

  // Live Data States
  const [lots, setLots] = useState<BulkLot[]>([]);
  const [quotations, setQuotations] = useState<VendorQuotation[]>([]);
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [invoices, setInvoices] = useState<VendorInvoice[]>([]);

  // Modals State
  const [selectedLotForQuote, setSelectedLotForQuote] = useState<BulkLot | null>(null);
  const [quoteUnits, setQuoteUnits] = useState<number>(1);
  const [quoteProposedPrice, setQuoteProposedPrice] = useState<number>(0);
  const [quoteNotes, setQuoteNotes] = useState<string>("");
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

  // Direct Purchase Modal State
  const [selectedLotForOrder, setSelectedLotForOrder] = useState<BulkLot | null>(null);
  const [orderUnits, setOrderUnits] = useState<number>(1);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Invoice Viewer Modal State
  const [viewingInvoice, setViewingInvoice] = useState<VendorInvoice | null>(null);

  const loadData = () => {
    setLots(getStoredBulkLots().filter((l) => l.is_published));
    setQuotations(getStoredQuotations());
    setOrders(getStoredOrders());
    setInvoices(getStoredInvoices());
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();

    const handleSync = () => loadData();
    window.addEventListener("reloop_bulk_lots_updated", handleSync);
    window.addEventListener("reloop_quotations_updated", handleSync);
    window.addEventListener("reloop_vendor_orders_updated", handleSync);
    window.addEventListener("reloop_vendor_invoices_updated", handleSync);

    return () => {
      window.removeEventListener("reloop_bulk_lots_updated", handleSync);
      window.removeEventListener("reloop_quotations_updated", handleSync);
      window.removeEventListener("reloop_vendor_orders_updated", handleSync);
      window.removeEventListener("reloop_vendor_invoices_updated", handleSync);
    };
  }, []);

  // Handle Quotation Submission
  const handleOpenQuoteModal = (lot: BulkLot) => {
    setSelectedLotForQuote(lot);
    setQuoteUnits(lot.min_purchase_qty || 1);
    setQuoteProposedPrice(Math.round(lot.bulk_price * 0.9));
    setQuoteNotes("");
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLotForQuote) return;

    if (quoteUnits < selectedLotForQuote.min_purchase_qty) {
      toast.error(
        "Invalid Quantity",
        `Minimum purchase requirement for this lot is ${selectedLotForQuote.min_purchase_qty} units.`
      );
      return;
    }

    if (quoteUnits > selectedLotForQuote.available_units) {
      toast.error(
        "Exceeds Available Units",
        `Only ${selectedLotForQuote.available_units} units are currently available.`
      );
      return;
    }

    setIsSubmittingQuote(true);
    try {
      const quotation = await submitVendorQuotation({
        lotId: selectedLotForQuote.id,
        requestedUnits: quoteUnits,
        proposedPrice: quoteProposedPrice,
        vendorNotes: quoteNotes,
      });

      toast.success(
        "Quotation Submitted",
        `Quotation ${quotation.reference_no} sent to ReLoop administration for pricing approval.`
      );
      setSelectedLotForQuote(null);
      loadData();
      setActiveTab("quotations");
    } catch (err) {
      console.error(err);
      toast.error("Error", "Could not submit quotation.");
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  // Handle Direct Purchase
  const handleOpenOrderModal = (lot: BulkLot) => {
    setSelectedLotForOrder(lot);
    setOrderUnits(lot.min_purchase_qty || 1);
  };

  const handleConfirmDirectOrder = async () => {
    if (!selectedLotForOrder) return;

    if (orderUnits > selectedLotForOrder.available_units) {
      toast.error("Inventory Exhausted", "Not enough units remaining in this lot.");
      return;
    }

    setIsPlacingOrder(true);
    try {
      const res = await placeVendorOrder({
        lotId: selectedLotForOrder.id,
        unitsPurchased: orderUnits,
      });

      toast.success(
        "Purchase Order Placed",
        `Order ${res.order.order_number} confirmed. Tax Invoice ${res.invoice.invoiceNumber} generated.`
      );
      setSelectedLotForOrder(null);
      loadData();
      setViewingInvoice(res.invoice);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unable to place order.";
      toast.error("Order Failed", message);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // Convert Quote to Order
  const handleConvertQuoteToOrder = async (quote: VendorQuotation) => {
    const lot = lots.find((l) => l.id === quote.lot_id);
    if (!lot) return;

    if (lot.available_units < quote.requested_units) {
      toast.error("Units Unavailable", "This lot no longer has sufficient remaining units.");
      return;
    }

    const price = quote.admin_quoted_price || quote.vendor_proposed_price || lot.bulk_price;

    try {
      const res = await placeVendorOrder({
        lotId: lot.id,
        unitsPurchased: quote.requested_units,
        unitPrice: Math.round(price / quote.requested_units),
        quotationId: quote.id,
      });

      toast.success(
        "Quotation Accepted",
        `Order ${res.order.order_number} confirmed at agreed quoted rate.`
      );
      loadData();
      setViewingInvoice(res.invoice);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Could not convert quote to order.";
      toast.error("Error", message);
    }
  };

  const navItems = [
    {
      label: "Wholesale Lots Catalog",
      href: "#lots",
      icon: Cpu,
      badge: `${lots.length}`,
    },
    {
      label: "My Quotations",
      href: "#quotations",
      icon: FileText,
      badge: quotations.filter((q) => q.status === "quoted").length > 0
        ? `${quotations.filter((q) => q.status === "quoted").length}`
        : undefined,
    },
    {
      label: "Purchase Orders",
      href: "#orders",
      icon: ShoppingBag,
      badge: `${orders.length}`,
    },
    {
      label: "Invoices & Manifests",
      href: "#invoices",
      icon: Layers,
      badge: `${invoices.length}`,
    },
    {
      label: "Business Credentials",
      href: "#profile",
      icon: Building2,
    },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Verified Vendor"
      roleBadgeVariant="signal"
      user={{
        name: CURRENT_VENDOR_PROFILE.business_name,
        email: user?.email || "vendor@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Vendor Portal", href: "/vendor-portal" },
        { label: "Wholesale Dashboard" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Verification Status Banner */}
        <div className="p-4 rounded-xl border border-signal/40 bg-amber-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-sm text-charcoal-900">
                  {CURRENT_VENDOR_PROFILE.business_name}
                </span>
                <StatusPill variant="signal" size="sm">
                  Verified Vendor
                </StatusPill>
                <span className="text-xs font-mono bg-white px-2 py-0.5 rounded border border-sage-200 text-charcoal-600">
                  GSTIN: {CURRENT_VENDOR_PROFILE.registration_no}
                </span>
              </div>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Authorized for bulk parts recovery, quotation submissions, and tax-exempt B2B electronic manifest transfers.
              </p>
            </div>
          </div>
          <DemoBadge />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Available Wholesale Lots"
            value={lots.reduce((acc, l) => acc + (l.available_units > 0 ? 1 : 0), 0).toString()}
            sublabel="Ready in Central Facility"
            icon={<Cpu className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
          <StatCard
            label="Active Quotations"
            value={quotations.filter((q) => q.status === "requested" || q.status === "quoted").length.toString()}
            sublabel={`${quotations.filter((q) => q.status === "quoted").length} ready for PO`}
            icon={<FileText className="w-4 h-4 text-amber-600" />}
            isDemo={true}
          />
          <StatCard
            label="Total Purchase Orders"
            value={orders.length.toString()}
            sublabel="Confirmed B2B transfers"
            icon={<ShoppingBag className="w-4 h-4 text-emerald-600" />}
            isDemo={true}
          />
          <StatCard
            label="Total Procurement Spend"
            value={`₹${orders.reduce((acc, o) => acc + o.total_amount, 0).toLocaleString("en-IN")}`}
            sublabel="All GST inclusive"
            icon={<DollarSign className="w-4 h-4 text-charcoal-900" />}
            isDemo={true}
          />
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-sage-200 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("lots")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "lots"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Wholesale Lots Catalog ({lots.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("quotations")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === "quotations"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            My Quotations ({quotations.length})
            {quotations.filter((q) => q.status === "quoted").length > 0 && (
              <span className="w-2 h-2 rounded-full bg-signal" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "orders"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Purchase Orders ({orders.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("invoices")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "invoices"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Invoices &amp; Manifests ({invoices.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "profile"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Business Credentials
          </button>
        </div>

        {/* TAB 1: WHOLESALE LOTS CATALOG */}
        {activeTab === "lots" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-display font-bold text-charcoal-900">
                  Wholesale Bulk Lots Ready for Component Harvesting
                </h2>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  Real-time inventory from diagnostic bench testing. Prices unlocked for verified vendor account.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {lots.map((lot) => {
                const isSoldOut = lot.available_units <= 0;
                const perUnitPrice = Math.round(lot.bulk_price / lot.total_units);

                return (
                  <div
                    key={lot.id}
                    className={`bg-white rounded-xl border p-6 shadow-xs flex flex-col justify-between transition-all ${
                      isSoldOut ? "border-sage-200 opacity-60" : "border-sage-200 hover:border-forest-600/40"
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold bg-charcoal-900 text-white px-2 py-0.5 rounded">
                              {lot.lot_number}
                            </span>
                            <span
                              className={`font-mono text-xs font-semibold px-2 py-0.5 rounded border ${
                                isSoldOut
                                  ? "bg-red-50 text-red-700 border-red-200"
                                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
                              }`}
                            >
                              {isSoldOut ? "SOLD OUT" : `${lot.available_units} / ${lot.total_units} Units Left`}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-base text-charcoal-900">
                            {lot.title}
                          </h3>
                        </div>

                        {/* Price Badge */}
                        <div className="text-right shrink-0">
                          <span className="font-mono text-xl font-bold text-forest-900 block">
                            ₹{lot.bulk_price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[10px] font-mono text-charcoal-500">
                            ~₹{perUnitPrice.toLocaleString("en-IN")}/unit bulk
                          </span>
                        </div>
                      </div>

                      {/* Image Thumbnail */}
                      <div className="relative h-40 rounded-lg overflow-hidden bg-sage-50 border border-sage-200">
                        <Image
                          src={
                            lot.images?.[0] ||
                            "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80"
                          }
                          alt={lot.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Condition & Diagnostic Assessment */}
                      <div className="bg-sage-50/70 rounded-lg p-3 border border-sage-200 text-xs text-charcoal-700 space-y-1">
                        <span className="font-mono font-bold text-[11px] text-charcoal-900 block">
                          Diagnostic Bench Assessment:
                        </span>
                        <p className="leading-relaxed">{lot.condition_summary}</p>
                      </div>

                      {/* Salvageable Components */}
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-charcoal-500 font-bold block">
                          Recoverable Components:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {lot.salvageable_components.map((part, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-mono bg-white text-forest-900 px-2 py-0.5 rounded border border-sage-200 shadow-2xs"
                            >
                              • {part}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions Footer */}
                    <div className="pt-5 mt-5 border-t border-sage-100 flex items-center justify-between gap-3">
                      <div className="text-xs text-charcoal-500 font-mono">
                        Min. Order: <strong>{lot.min_purchase_qty} Unit</strong>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={isSoldOut}
                          onClick={() => handleOpenQuoteModal(lot)}
                        >
                          Request Quotation
                        </Button>

                        <Button
                          variant="primary"
                          size="sm"
                          disabled={isSoldOut}
                          onClick={() => handleOpenOrderModal(lot)}
                        >
                          Direct Purchase
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: MY QUOTATIONS */}
        {activeTab === "quotations" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-display font-bold text-charcoal-900">
                Custom Quotations &amp; Price Inquiries
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Negotiate bulk volume pricing or customized logistical terms for micro-soldering labs.
              </p>
            </div>

            {quotations.length === 0 ? (
              <div className="p-8 text-center text-charcoal-500 text-sm border border-dashed border-sage-300 rounded-lg">
                No quotation requests submitted yet. Browse the wholesale catalog to request custom rates.
              </div>
            ) : (
              <div className="divide-y divide-sage-200">
                {quotations.map((q) => {
                  const lot = lots.find((l) => l.id === q.lot_id);

                  let statusVariant: "warning" | "signal" | "success" | "error" = "warning";
                  if (q.status === "quoted") statusVariant = "signal";
                  if (q.status === "approved" || q.status === "confirmed") statusVariant = "success";
                  if (q.status === "rejected") statusVariant = "error";

                  return (
                    <div key={q.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-charcoal-900">
                              {q.reference_no}
                            </span>
                            <StatusPill variant={statusVariant} size="sm">
                              {q.status.toUpperCase()}
                            </StatusPill>
                            <span className="text-[11px] font-mono text-charcoal-400">
                              {new Date(q.created_at).toLocaleDateString("en-IN", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-sm text-charcoal-900">
                            {lot ? lot.title : `Lot ID: ${q.lot_id}`}
                          </h4>
                        </div>

                        <div className="text-right sm:text-right">
                          <span className="text-xs text-charcoal-500 block">Requested Units</span>
                          <span className="font-mono font-bold text-sm text-charcoal-900">
                            {q.requested_units} Units
                          </span>
                        </div>
                      </div>

                      {/* Pricing Comparison */}
                      <div className="bg-sage-50/60 rounded-lg p-3 border border-sage-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                        <div className="space-y-0.5">
                          <span className="text-charcoal-500 text-[11px] block">Your Proposed Price:</span>
                          <span className="font-mono font-bold text-charcoal-900">
                            ₹{(q.vendor_proposed_price || 0).toLocaleString("en-IN")}
                          </span>
                        </div>

                        {q.admin_quoted_price && (
                          <div className="space-y-0.5">
                            <span className="text-amber-800 text-[11px] font-bold block">Admin Approved Quote:</span>
                            <span className="font-mono font-bold text-base text-forest-900">
                              ₹{q.admin_quoted_price.toLocaleString("en-IN")}
                            </span>
                          </div>
                        )}

                        {q.admin_notes && (
                          <div className="w-full text-xs text-charcoal-600 bg-white p-2 rounded border border-sage-200 mt-1">
                            <strong className="text-charcoal-800">Admin Feedback:</strong> {q.admin_notes}
                          </div>
                        )}
                      </div>

                      {/* Accept Quote CTA */}
                      {q.status === "quoted" && (
                        <div className="flex justify-end gap-2 pt-1">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleConvertQuoteToOrder(q)}
                            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                          >
                            Accept Quoted Price &amp; Issue Purchase Order
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PURCHASE ORDERS */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-display font-bold text-charcoal-900">
                Confirmed Wholesale Purchase Orders
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Electronic custody records and tracking for bulk parts recovery.
              </p>
            </div>

            {orders.length === 0 ? (
              <div className="p-8 text-center text-charcoal-500 text-sm border border-dashed border-sage-300 rounded-lg">
                No orders confirmed yet.
              </div>
            ) : (
              <div className="divide-y divide-sage-200">
                {orders.map((ord) => {
                  const lot = lots.find((l) => l.id === ord.lot_id);
                  const matchingInvoice = invoices.find((i) => i.orderId === ord.id);

                  let statusVariant: "success" | "signal" | "warning" = "success";
                  if (ord.status === "confirmed") statusVariant = "warning";
                  if (ord.status === "dispatched") statusVariant = "signal";

                  return (
                    <div key={ord.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-charcoal-900">
                            {ord.order_number}
                          </span>
                          <StatusPill variant={statusVariant} size="sm">
                            {ord.status.toUpperCase()}
                          </StatusPill>
                          <span className="text-[11px] font-mono text-charcoal-400">
                            {new Date(ord.created_at).toLocaleDateString("en-IN", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-sm text-charcoal-900">
                          {lot ? lot.title : `Lot ID: ${ord.lot_id}`}
                        </h4>
                        <p className="text-xs text-charcoal-500 font-mono mt-0.5">
                          {ord.units_purchased} Units Allocated • Payment: DEMO (is_demo = true)
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <span className="font-mono text-lg font-bold text-forest-900 block">
                            ₹{ord.total_amount.toLocaleString("en-IN")}
                          </span>
                          <span className="text-[10px] text-charcoal-400 font-mono">
                            Incl. 18% GST
                          </span>
                        </div>

                        {matchingInvoice && (
                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<Printer className="w-3.5 h-3.5" />}
                            onClick={() => setViewingInvoice(matchingInvoice)}
                          >
                            View Invoice
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: INVOICES & MANIFESTS */}
        {activeTab === "invoices" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-display font-bold text-charcoal-900">
                Official B2B Tax Invoices &amp; Transfer Manifests
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                GST-compliant commercial invoices with itemized HSN codes and electronic transfer proof.
              </p>
            </div>

            <div className="divide-y divide-sage-200">
              {invoices.map((inv) => (
                <div key={inv.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-forest-900 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                        {inv.invoiceNumber}
                      </span>
                      <span className="text-xs text-charcoal-500 font-mono">
                        PO: {inv.orderNumber}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-sm text-charcoal-900">
                      {inv.lotTitle} ({inv.lotNumber})
                    </h4>
                    <p className="text-xs text-charcoal-500 font-mono">
                      Quantity: {inv.unitsPurchased} Units • Issued:{" "}
                      {new Date(inv.issueDate).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <span className="font-mono text-base font-bold text-charcoal-900 block">
                        ₹{inv.totalAmount.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] text-charcoal-500 font-mono">
                        Tax: ₹{(inv.cgst + inv.sgst).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<Printer className="w-3.5 h-3.5" />}
                      onClick={() => setViewingInvoice(inv)}
                    >
                      Print Invoice
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: BUSINESS PROFILE */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-display font-bold text-charcoal-900">
                Verified Vendor Business Credentials
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Official entity details registered for B2B e-waste procurement.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-display">
              <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-1">
                <span className="text-xs text-charcoal-500 block">Business Legal Name</span>
                <strong className="text-charcoal-900">{CURRENT_VENDOR_PROFILE.business_name}</strong>
              </div>

              <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-1">
                <span className="text-xs text-charcoal-500 block">GSTIN / Registration No.</span>
                <strong className="font-mono text-charcoal-900">{CURRENT_VENDOR_PROFILE.registration_no}</strong>
              </div>

              <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-1">
                <span className="text-xs text-charcoal-500 block">Facility Type</span>
                <strong className="text-charcoal-900">{CURRENT_VENDOR_PROFILE.business_type}</strong>
              </div>

              <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-1">
                <span className="text-xs text-charcoal-500 block">Contact Phone</span>
                <strong className="font-mono text-charcoal-900">{CURRENT_VENDOR_PROFILE.phone}</strong>
              </div>

              <div className="p-4 rounded-lg bg-sage-50 border border-sage-200 space-y-1 sm:col-span-2">
                <span className="text-xs text-charcoal-500 block">Physical Facility Address</span>
                <strong className="text-charcoal-900">
                  {CURRENT_VENDOR_PROFILE.address}, {CURRENT_VENDOR_PROFILE.city},{" "}
                  {CURRENT_VENDOR_PROFILE.state} {CURRENT_VENDOR_PROFILE.postal_code}
                </strong>
              </div>

              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1 sm:col-span-2">
                <span className="text-xs text-emerald-800 font-bold block">Verification Audit Record</span>
                <p className="text-xs text-charcoal-700">
                  {CURRENT_VENDOR_PROFILE.verification_notes} (Approved by {CURRENT_VENDOR_PROFILE.verified_by})
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- MODAL: REQUEST QUOTATION --- */}
      {selectedLotForQuote && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedLotForQuote(null)}
          title={`Request Quotation: ${selectedLotForQuote.lot_number}`}
          maxWidth="md"
        >
          <form onSubmit={handleSubmitQuote} className="space-y-4">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs">
              <span className="font-bold text-charcoal-900 block">{selectedLotForQuote.title}</span>
              <span className="text-charcoal-500">
                Available: {selectedLotForQuote.available_units} units • Min. Purchase:{" "}
                {selectedLotForQuote.min_purchase_qty} units
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Requested Units"
                type="number"
                min={selectedLotForQuote.min_purchase_qty}
                max={selectedLotForQuote.available_units}
                value={quoteUnits}
                onChange={(e) => setQuoteUnits(Number(e.target.value))}
                required
              />

              <Input
                label="Proposed Total (₹ INR)"
                type="number"
                value={quoteProposedPrice}
                onChange={(e) => setQuoteProposedPrice(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Logistics &amp; Delivery Notes
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Need self-pickup from Central Hub with anti-static packaging..."
                value={quoteNotes}
                onChange={(e) => setQuoteNotes(e.target.value)}
                className="w-full p-2.5 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedLotForQuote(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isSubmittingQuote}
              >
                Submit Quotation Request
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* --- MODAL: DIRECT PURCHASE ORDER --- */}
      {selectedLotForOrder && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedLotForOrder(null)}
          title={`Confirm Direct Purchase: ${selectedLotForOrder.lot_number}`}
          maxWidth="md"
        >
          <div className="space-y-4">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs">
              <span className="font-bold text-charcoal-900 block">{selectedLotForOrder.title}</span>
              <span className="text-charcoal-500">
                Available: {selectedLotForOrder.available_units} units • Standard Rate: ₹
                {Math.round(selectedLotForOrder.bulk_price / selectedLotForOrder.total_units)}/unit
              </span>
            </div>

            <div>
              <Input
                label="Units to Purchase"
                type="number"
                min={selectedLotForOrder.min_purchase_qty}
                max={selectedLotForOrder.available_units}
                value={orderUnits}
                onChange={(e) => setOrderUnits(Number(e.target.value))}
                required
              />
            </div>

            {/* Price Calculations */}
            {(() => {
              const unitPrice = Math.round(selectedLotForOrder.bulk_price / selectedLotForOrder.total_units);
              const subtotal = unitPrice * orderUnits;
              const cgst = Math.round(subtotal * 0.09);
              const sgst = Math.round(subtotal * 0.09);
              const total = subtotal + cgst + sgst;

              return (
                <div className="border-t border-b border-sage-200 py-3 space-y-1.5 text-xs font-display">
                  <div className="flex justify-between text-charcoal-600">
                    <span>Subtotal ({orderUnits} units):</span>
                    <span className="font-mono text-charcoal-900">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-600">
                    <span>CGST (9%):</span>
                    <span className="font-mono text-charcoal-900">₹{cgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-600">
                    <span>SGST (9%):</span>
                    <span className="font-mono text-charcoal-900">₹{sgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-charcoal-900 pt-1 border-t border-sage-100">
                    <span>Total Payable (Demo):</span>
                    <span className="font-mono text-forest-900">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              );
            })()}

            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900">
              <span className="font-bold block">Transactional Allocation:</span>
              On confirmation, {orderUnits} units will be immediately subtracted from lot inventory to prevent overselling.
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedLotForOrder(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                isLoading={isPlacingOrder}
                onClick={handleConfirmDirectOrder}
              >
                Issue Purchase Order (Demo)
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* --- MODAL: OFFICIAL B2B TAX INVOICE VIEWER --- */}
      {viewingInvoice && (
        <Modal
          isOpen={true}
          onClose={() => setViewingInvoice(null)}
          title={`B2B Tax Invoice: ${viewingInvoice.invoiceNumber}`}
          maxWidth="lg"
        >
          <div className="space-y-6 text-xs font-display">
            {/* Invoice Header */}
            <div className="border-b border-sage-200 pb-4 flex justify-between items-start">
              <div>
                <h3 className="font-display font-bold text-lg text-forest-900">ReLoop Technologies Pvt Ltd</h3>
                <p className="text-charcoal-500">Circular Electronics Central Logistics Terminal</p>
                <p className="font-mono text-[11px] text-charcoal-600">GSTIN: 29AABCR8810K1ZX</p>
                <p className="text-charcoal-500">Electronic City Phase 1, Bengaluru 560100</p>
              </div>

              <div className="text-right">
                <span className="font-mono text-sm font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200 block">
                  TAX INVOICE
                </span>
                <span className="font-mono text-xs font-bold text-charcoal-900 block mt-1">
                  {viewingInvoice.invoiceNumber}
                </span>
                <span className="text-charcoal-500 font-mono text-[11px]">
                  Date: {new Date(viewingInvoice.issueDate).toLocaleDateString("en-IN")}
                </span>
              </div>
            </div>

            {/* Bill To */}
            <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200">
              <span className="text-[11px] font-mono uppercase text-charcoal-500 font-bold block mb-1">
                Billed To (Certified Vendor Entity):
              </span>
              <p className="font-bold text-charcoal-900 text-sm">{viewingInvoice.vendorName}</p>
              <p className="font-mono text-charcoal-700">GSTIN: {viewingInvoice.vendorGst}</p>
              <p className="text-charcoal-600">{viewingInvoice.vendorAddress}</p>
            </div>

            {/* Line Items Table */}
            <div className="border border-sage-200 rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-sage-100 text-charcoal-800 font-bold border-b border-sage-200 text-[11px]">
                  <tr>
                    <th className="p-2.5">Item Description</th>
                    <th className="p-2.5 text-center">HSN</th>
                    <th className="p-2.5 text-center">Qty</th>
                    <th className="p-2.5 text-right">Unit Rate</th>
                    <th className="p-2.5 text-right">Taxable Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-200">
                  <tr>
                    <td className="p-2.5">
                      <strong>{viewingInvoice.lotTitle}</strong>
                      <span className="text-[10px] text-charcoal-500 block font-mono">Lot: {viewingInvoice.lotNumber}</span>
                    </td>
                    <td className="p-2.5 text-center font-mono text-charcoal-600">854890</td>
                    <td className="p-2.5 text-center font-mono font-bold">{viewingInvoice.unitsPurchased}</td>
                    <td className="p-2.5 text-right font-mono">₹{viewingInvoice.unitPrice.toLocaleString("en-IN")}</td>
                    <td className="p-2.5 text-right font-mono font-bold">₹{viewingInvoice.subtotal.toLocaleString("en-IN")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Tax Computation */}
            <div className="max-w-xs ml-auto space-y-1.5 border-t border-sage-200 pt-3">
              <div className="flex justify-between text-charcoal-600">
                <span>Subtotal:</span>
                <span className="font-mono text-charcoal-900">₹{viewingInvoice.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-charcoal-600">
                <span>CGST (9%):</span>
                <span className="font-mono text-charcoal-900">₹{viewingInvoice.cgst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-charcoal-600">
                <span>SGST (9%):</span>
                <span className="font-mono text-charcoal-900">₹{viewingInvoice.sgst.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-charcoal-900 border-t border-sage-200 pt-1">
                <span>Total Invoice Value:</span>
                <span className="font-mono text-forest-900">₹{viewingInvoice.totalAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-sage-200">
              <span className="text-[11px] font-mono text-charcoal-500">
                Computer-generated B2B manifest • No signature required • Demo Mode Active
              </span>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
              >
                Print / Save PDF
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardShell>
  );
}
