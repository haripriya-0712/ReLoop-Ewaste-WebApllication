"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Cpu,
  Plus,
  FileText,
  ShoppingBag,
  Layers,
  CheckCircle2,
  XCircle,
  Truck,
  Building2,
  DollarSign,
  AlertTriangle,
  ArrowRight,
  Eye,
  Printer,
  Sparkles,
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
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getStoredBulkLots,
  saveStoredBulkLots,
  getStoredQuotations,
  getStoredOrders,
  getStoredInvoices,
  adminRespondToQuotation,
  adminApproveQuotation,
  adminRejectQuotation,
  updateVendorOrderStatus,
  createBulkLot,
  toggleBulkLotPublish,
  getDiagnosticCandidates,
  VendorInvoice,
} from "@/lib/services/vendor";
import { BulkLot, VendorQuotation, VendorOrder, VendorOrderStatus } from "@/types/database";
import { BulkLotCandidate } from "@/lib/services/inspections";

export default function AdminBulkLotsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [activeTab, setActiveTab] = useState<"lots" | "quotes" | "orders">("lots");

  // Live Data States
  const [lots, setLots] = useState<BulkLot[]>([]);
  const [quotations, setQuotations] = useState<VendorQuotation[]>([]);
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [invoices, setInvoices] = useState<VendorInvoice[]>([]);
  const [candidates, setCandidates] = useState<BulkLotCandidate[]>([]);

  // Create Lot Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newLotTitle, setNewLotTitle] = useState("");
  const [newLotNumber, setNewLotNumber] = useState("");
  const [newLotUnits, setNewLotUnits] = useState(10);
  const [newLotPrice, setNewLotPrice] = useState(20000);
  const [newLotMinQty, setNewLotMinQty] = useState(1);
  const [newLotCondition, setNewLotCondition] = useState("");
  const [newLotComponents, setNewLotComponents] = useState("Tested Motherboards, Camera Modules, Speaker Harnesses");
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<string[]>([]);
  const [isCreatingLot, setIsCreatingLot] = useState(false);

  // Review Quotation Modal State
  const [selectedQuote, setSelectedQuote] = useState<VendorQuotation | null>(null);
  const [adminQuotePrice, setAdminQuotePrice] = useState<number>(0);
  const [adminQuoteNotes, setAdminQuoteNotes] = useState<string>("");

  // Invoice Viewer Modal
  const [viewingInvoice, setViewingInvoice] = useState<VendorInvoice | null>(null);

  const loadData = async () => {
    setLots(getStoredBulkLots());
    setQuotations(getStoredQuotations());
    setOrders(getStoredOrders());
    setInvoices(getStoredInvoices());
    const cands = await getDiagnosticCandidates();
    setCandidates(cands);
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

  // Handle Create Lot
  const handleOpenCreateModal = () => {
    const nextNum = lots.length + 8;
    setNewLotNumber(`LOT-2026-${nextNum < 10 ? "0" + nextNum : nextNum}`);
    setNewLotTitle("");
    setNewLotUnits(12);
    setNewLotPrice(25000);
    setNewLotMinQty(1);
    setNewLotCondition(
      "Bench assessment: Logic boards boot normally under DC bench power. Casing damaged or uneconomical for consumer refurbishment."
    );
    setNewLotComponents("Tested Motherboards, LCD Panels, Front Camera Modules, Sub-Boards");
    setSelectedCandidateIds(candidates.map((c) => c.id));
    setIsCreateModalOpen(true);
  };

  const handleCreateLotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLotTitle.trim()) {
      toast.error("Title Required", "Please enter a title for the wholesale lot.");
      return;
    }

    setIsCreatingLot(true);
    try {
      const parts = newLotComponents.split(",").map((p) => p.trim()).filter(Boolean);
      const created = await createBulkLot({
        title: newLotTitle,
        lot_number: newLotNumber,
        total_units: Number(newLotUnits),
        bulk_price: Number(newLotPrice),
        min_purchase_qty: Number(newLotMinQty),
        condition_summary: newLotCondition,
        salvageable_components: parts,
        candidate_ids: selectedCandidateIds,
      });

      toast.success(
        "Bulk Lot Created",
        `${created.lot_number} (${created.title}) published to Verified Vendor catalog.`
      );
      setIsCreateModalOpen(false);
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Error", "Could not create wholesale lot.");
    } finally {
      setIsCreatingLot(false);
    }
  };

  // Toggle Publish
  const handleTogglePublish = async (lot: BulkLot) => {
    await toggleBulkLotPublish(lot.id, !lot.is_published);
    toast.info(
      lot.is_published ? "Lot Unpublished" : "Lot Published",
      `${lot.lot_number} visibility updated.`
    );
    loadData();
  };

  // Handle Quotation Actions
  const handleOpenQuoteModal = (quote: VendorQuotation) => {
    setSelectedQuote(quote);
    setAdminQuotePrice(quote.admin_quoted_price || quote.vendor_proposed_price || 15000);
    setAdminQuoteNotes(quote.admin_notes || "Approved special pricing for verified repair facility.");
  };

  const handleSendQuoteResponse = async (status: "quoted" | "approved" | "rejected") => {
    if (!selectedQuote) return;

    if (status === "quoted") {
      await adminRespondToQuotation(selectedQuote.id, Number(adminQuotePrice), adminQuoteNotes);
      toast.success("Quotation Sent", `Price offer of ₹${adminQuotePrice} sent to vendor.`);
    } else if (status === "approved") {
      await adminApproveQuotation(selectedQuote.id);
      toast.success("Quotation Approved", "Vendor can now convert this quotation into a confirmed purchase order.");
    } else if (status === "rejected") {
      await adminRejectQuotation(selectedQuote.id, adminQuoteNotes);
      toast.warning("Quotation Rejected", "Vendor has been notified.");
    }

    setSelectedQuote(null);
    loadData();
  };

  // Handle Order Status Progression
  const handleUpdateOrderStatus = async (orderId: string, nextStatus: VendorOrderStatus) => {
    await updateVendorOrderStatus(orderId, nextStatus);
    toast.success("Order Updated", `Status changed to ${nextStatus.toUpperCase()}`);
    loadData();
  };

  const navItems = getAdminNavItems(2, 1);

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Platform Administrator"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Dr. Vikram Seth",
        email: user?.email || "admin@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Admin Console", href: "/admin/dashboard" },
        { label: "Bulk Lots & Inventory" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-signal font-bold">
                B2B Component Recovery Module
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              Bulk Lots &amp; Vendor Procurement Console
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl font-display">
              Manage wholesale lots grouped from diagnostic bench inspections, review vendor price quotations, and dispatch certified B2B component recovery manifests.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreateModal}
          >
            Create Wholesale Lot
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active Wholesale Lots"
            value={lots.filter((l) => l.is_published).length.toString()}
            sublabel={`${lots.reduce((acc, l) => acc + l.available_units, 0)} units in facility`}
            icon={<Cpu className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
          <StatCard
            label="Pending Quotations"
            value={quotations.filter((q) => q.status === "requested").length.toString()}
            sublabel="Awaiting price response"
            icon={<FileText className="w-4 h-4 text-amber-600" />}
            isDemo={true}
          />
          <StatCard
            label="Confirmed Orders"
            value={orders.length.toString()}
            sublabel={`${orders.reduce((acc, o) => acc + o.units_purchased, 0)} units allocated`}
            icon={<ShoppingBag className="w-4 h-4 text-emerald-600" />}
            isDemo={true}
          />
          <StatCard
            label="B2B Revenue (Demo)"
            value={`₹${orders.reduce((acc, o) => acc + o.total_amount, 0).toLocaleString("en-IN")}`}
            sublabel="GST inclusive"
            icon={<DollarSign className="w-4 h-4 text-charcoal-900" />}
            isDemo={true}
          />
        </div>

        {/* Tab Controls */}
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
            Wholesale Lots ({lots.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("quotes")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === "quotes"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Quotation Requests ({quotations.length})
            {quotations.filter((q) => q.status === "requested").length > 0 && (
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
            Purchase Orders &amp; Invoices ({orders.length})
          </button>
        </div>

        {/* TAB 1: WHOLESALE LOTS */}
        {activeTab === "lots" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-display font-bold text-charcoal-900">
                  Bulk Lots Inventory &amp; Catalog
                </h2>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  Devices grouped for certified repair vendors. Stock decrements automatically upon confirmed orders.
                </p>
              </div>

              {candidates.length > 0 && (
                <div className="text-xs font-mono bg-sage-50 border border-sage-200 px-3 py-1.5 rounded-lg text-charcoal-700">
                  <span className="font-bold text-forest-800">{candidates.length}</span> devices awaiting lot aggregation from diagnostic bench
                </div>
              )}
            </div>

            <div className="divide-y divide-sage-200">
              {lots.map((lot) => {
                const isSoldOut = lot.available_units <= 0;
                return (
                  <div key={lot.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-white bg-charcoal-900 px-2 py-0.5 rounded">
                            {lot.lot_number}
                          </span>
                          <span
                            className={`font-mono text-xs font-semibold px-2 py-0.5 rounded border ${
                              isSoldOut
                                ? "bg-red-50 text-red-700 border-red-200"
                                : "bg-emerald-50 text-emerald-800 border-emerald-200"
                            }`}
                          >
                            {isSoldOut ? "0 UNITS LEFT" : `${lot.available_units} / ${lot.total_units} Units Available`}
                          </span>
                          <StatusPill variant={lot.is_published ? "forest" : "neutral"} size="sm">
                            {lot.is_published ? "PUBLISHED" : "DRAFT"}
                          </StatusPill>
                        </div>
                        <h3 className="font-display font-bold text-base text-charcoal-900">
                          {lot.title}
                        </h3>
                        <p className="text-xs text-charcoal-600 mt-1 line-clamp-1 max-w-2xl">
                          {lot.condition_summary}
                        </p>
                      </div>

                      <div className="text-right sm:text-right shrink-0">
                        <span className="font-mono text-lg font-bold text-forest-900 block">
                          ₹{lot.bulk_price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-[10px] text-charcoal-500 font-mono">
                          Min. Qty: {lot.min_purchase_qty} Unit
                        </span>
                      </div>
                    </div>

                    {/* Salvageable Tags & Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {lot.salvageable_components.slice(0, 3).map((comp, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-mono bg-sage-50 text-charcoal-700 px-2 py-0.5 rounded border border-sage-200"
                          >
                            ✓ {comp}
                          </span>
                        ))}
                        {lot.salvageable_components.length > 3 && (
                          <span className="text-[11px] font-mono text-charcoal-500">
                            +{lot.salvageable_components.length - 3} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleTogglePublish(lot)}
                        >
                          {lot.is_published ? "Unpublish" : "Publish"}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: QUOTATION REQUESTS */}
        {activeTab === "quotes" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                Vendor Quotations &amp; Custom Price Inquiries
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Review proposed rates from micro-soldering and repair businesses. Approved quotes allow vendors to generate instant purchase orders.
              </p>
            </div>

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
                          <span className="text-[11px] font-mono text-charcoal-500">
                            Kavita Electronics (GST: 29AAEC1029F1Z2)
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-sm text-charcoal-900">
                          {lot ? lot.title : `Lot ID: ${q.lot_id}`}
                        </h4>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-charcoal-500 block">Requested Units</span>
                        <span className="font-mono font-bold text-sm text-charcoal-900">
                          {q.requested_units} Units
                        </span>
                      </div>
                    </div>

                    <div className="bg-sage-50/70 rounded-lg p-3 border border-sage-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                      <div>
                        <span className="text-charcoal-500 text-[11px] block">Vendor Proposed Price:</span>
                        <span className="font-mono font-bold text-charcoal-900">
                          ₹{(q.vendor_proposed_price || 0).toLocaleString("en-IN")}
                        </span>
                      </div>

                      {q.admin_quoted_price && (
                        <div>
                          <span className="text-amber-800 text-[11px] font-bold block">Your Quoted Rate:</span>
                          <span className="font-mono font-bold text-sm text-forest-900">
                            ₹{q.admin_quoted_price.toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}

                      {q.admin_notes && (
                        <div className="w-full text-xs text-charcoal-600 bg-white p-2 rounded border border-sage-200">
                          <strong>Admin Remarks:</strong> {q.admin_notes}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleOpenQuoteModal(q)}
                      >
                        {q.status === "requested" ? "Respond to Quotation" : "Update Quote / Notes"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: PURCHASE ORDERS & INVOICES */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                Confirmed Vendor Purchase Orders &amp; Invoices
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Dispatch management and official B2B tax invoice records.
              </p>
            </div>

            <div className="divide-y divide-sage-200">
              {orders.map((ord) => {
                const lot = lots.find((l) => l.id === ord.lot_id);
                const matchingInvoice = invoices.find((i) => i.orderId === ord.id);

                return (
                  <div key={ord.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-charcoal-900">
                          {ord.order_number}
                        </span>
                        <StatusPill
                          variant={ord.status === "dispatched" || ord.status === "completed" ? "forest" : "signal"}
                          size="sm"
                        >
                          {ord.status.toUpperCase()}
                        </StatusPill>
                        <span className="text-xs text-charcoal-500 font-mono">
                          Kavita Electronics (S.P. Road Hub)
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-sm text-charcoal-900">
                        {lot ? lot.title : `Lot ID: ${ord.lot_id}`}
                      </h4>
                      <p className="text-xs text-charcoal-500 font-mono">
                        {ord.units_purchased} Units Allocated • Total: ₹{ord.total_amount.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {ord.status === "confirmed" && (
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<Truck className="w-3.5 h-3.5" />}
                          onClick={() => handleUpdateOrderStatus(ord.id, "dispatched")}
                        >
                          Mark Dispatched
                        </Button>
                      )}

                      {ord.status === "dispatched" && (
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                          onClick={() => handleUpdateOrderStatus(ord.id, "completed")}
                        >
                          Mark Completed
                        </Button>
                      )}

                      {matchingInvoice && (
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<Printer className="w-3.5 h-3.5" />}
                          onClick={() => setViewingInvoice(matchingInvoice)}
                        >
                          View B2B Invoice
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* --- MODAL: CREATE WHOLESALE LOT --- */}
      {isCreateModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsCreateModalOpen(false)}
          title="Create & Group Wholesale Bulk Lot"
          maxWidth="lg"
        >
          <form onSubmit={handleCreateLotSubmit} className="space-y-4">
            {/* Candidate Devices from Diagnostic Bench */}
            {candidates.length > 0 && (
              <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 space-y-2">
                <span className="text-xs font-mono font-bold text-forest-800 uppercase block">
                  Select Routed Candidates from Diagnostic Bench:
                </span>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {candidates.map((cand) => (
                    <label key={cand.id} className="flex items-center gap-2 text-xs text-charcoal-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCandidateIds.includes(cand.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCandidateIds([...selectedCandidateIds, cand.id]);
                          } else {
                            setSelectedCandidateIds(selectedCandidateIds.filter((id) => id !== cand.id));
                          }
                        }}
                        className="rounded border-sage-300 text-forest-700"
                      />
                      <span className="font-bold">{cand.device_title}</span>
                      <span className="text-charcoal-500 font-mono text-[11px]">
                        ({cand.salvageable_parts.slice(0, 2).join(", ")})
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Lot Reference Number"
                value={newLotNumber}
                onChange={(e) => setNewLotNumber(e.target.value)}
                required
              />

              <Input
                label="Wholesale Lot Title"
                placeholder="e.g. Mixed Laptop Motherboard & Display Lot (15 Units)"
                value={newLotTitle}
                onChange={(e) => setNewLotTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Input
                label="Total Units"
                type="number"
                value={newLotUnits}
                onChange={(e) => setNewLotUnits(Number(e.target.value))}
                required
              />

              <Input
                label="Bulk Price (₹ INR)"
                type="number"
                value={newLotPrice}
                onChange={(e) => setNewLotPrice(Number(e.target.value))}
                required
              />

              <Input
                label="Min. Purchase Qty"
                type="number"
                value={newLotMinQty}
                onChange={(e) => setNewLotMinQty(Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Diagnostic Bench Condition Summary
              </label>
              <textarea
                rows={2}
                value={newLotCondition}
                onChange={(e) => setNewLotCondition(e.target.value)}
                className="w-full p-2.5 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Salvageable Components (Comma-separated)
              </label>
              <Input
                value={newLotComponents}
                onChange={(e) => setNewLotComponents(e.target.value)}
                placeholder="e.g. 12x Motherboards, 8x FHD Panels, Wi-Fi Cards"
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsCreateModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isCreatingLot}
              >
                Publish Lot to Vendor Catalog
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* --- MODAL: RESPOND TO QUOTATION --- */}
      {selectedQuote && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedQuote(null)}
          title={`Respond to Quotation: ${selectedQuote.reference_no}`}
          maxWidth="md"
        >
          <div className="space-y-4">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-charcoal-500">Requested Quantity:</span>
                <span className="font-mono font-bold text-charcoal-900">{selectedQuote.requested_units} Units</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Vendor Proposed Price:</span>
                <span className="font-mono font-bold text-charcoal-900">
                  ₹{(selectedQuote.vendor_proposed_price || 0).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <Input
              label="Admin Quoted Price (₹ INR Total)"
              type="number"
              value={adminQuotePrice}
              onChange={(e) => setAdminQuotePrice(Number(e.target.value))}
              required
            />

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Admin Notes / Delivery Logistics
              </label>
              <textarea
                rows={3}
                value={adminQuoteNotes}
                onChange={(e) => setAdminQuoteNotes(e.target.value)}
                className="w-full p-2.5 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
              />
            </div>

            <div className="flex flex-wrap justify-between items-center gap-2 pt-3 border-t border-sage-200">
              <Button
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => handleSendQuoteResponse("rejected")}
              >
                Reject Quotation
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSendQuoteResponse("approved")}
                >
                  Approve at Vendor Rate
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleSendQuoteResponse("quoted")}
                >
                  Send Official Quote
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* --- MODAL: B2B INVOICE VIEWER --- */}
      {viewingInvoice && (
        <Modal
          isOpen={true}
          onClose={() => setViewingInvoice(null)}
          title={`Official B2B Tax Invoice: ${viewingInvoice.invoiceNumber}`}
          maxWidth="lg"
        >
          <div className="space-y-6 text-xs font-display">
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

            <div className="bg-sage-50/70 p-3 rounded-lg border border-sage-200">
              <span className="text-[11px] font-mono uppercase text-charcoal-500 font-bold block mb-1">
                Billed To:
              </span>
              <p className="font-bold text-charcoal-900 text-sm">{viewingInvoice.vendorName}</p>
              <p className="font-mono text-charcoal-700">GSTIN: {viewingInvoice.vendorGst}</p>
              <p className="text-charcoal-600">{viewingInvoice.vendorAddress}</p>
            </div>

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

            <div className="flex justify-end pt-3 border-t border-sage-200">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
              >
                Print Invoice
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardShell>
  );
}

