"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CreditCard,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Clock,
  Printer,
  Sparkles,
  Search,
  Filter,
  ShieldCheck,
  Send,
  Building,
  Smartphone,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  DataCard,
  StatCard,
  StatusPill,
  DemoBadge,
  Input,
  Select,
  Modal,
  useToast,
} from "@/components/ui";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getStoredTransactions,
  reconcilePayment,
  disburseCustomerPayout,
  getFinancialMetrics,
} from "@/lib/services/payments";
import { dispatchNotification } from "@/lib/services/notifications";
import { PaymentTransaction, TransactionType, PaymentStatus } from "@/types/database";

export default function AdminPaymentsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [metrics, setMetrics] = useState({
    storeInflows: 0,
    wholesaleInflows: 0,
    totalInflows: 0,
    customerPayoutsCompleted: 0,
    pendingPayouts: 0,
    netBalance: 0,
  });

  // Filter & Search
  const [activeTab, setActiveTab] = useState<"all" | "payouts" | "store" | "vendor">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modals
  const [isDisburseModalOpen, setIsDisburseModalOpen] = useState(false);
  const [payoutRef, setPayoutRef] = useState("RL-PK-88105");
  const [payoutBeneficiary, setPayoutBeneficiary] = useState("Arun Verma");
  const [payoutAmount, setPayoutAmount] = useState<number>(1800);
  const [payoutMethod, setPayoutMethod] = useState("UPI (arun.v@okaxis)");
  const [payoutNotes, setPayoutNotes] = useState("Accepted binding valuation offer for Samsung Galaxy S9.");
  const [isSubmittingPayout, setIsSubmittingPayout] = useState(false);

  // Reconcile Modal
  const [selectedTxForReconcile, setSelectedTxForReconcile] = useState<PaymentTransaction | null>(null);
  const [reconcileUtr, setReconcileUtr] = useState("");
  const [reconcileNotes, setReconcileNotes] = useState("");

  const loadData = () => {
    const list = getStoredTransactions();
    setTransactions(list);
    setMetrics(getFinancialMetrics());
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();

    const handleSync = () => loadData();
    window.addEventListener("reloop_payments_updated", handleSync);
    return () => window.removeEventListener("reloop_payments_updated", handleSync);
  }, []);

  const handleDisburseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingPayout(true);
    try {
      const tx = await disburseCustomerPayout({
        relatedReference: payoutRef,
        beneficiaryName: payoutBeneficiary,
        amount: Number(payoutAmount),
        paymentMethod: payoutMethod,
        notes: payoutNotes,
      });

      // Also dispatch automated customer notification
      await dispatchNotification({
        recipientRole: "customer",
        recipientName: payoutBeneficiary,
        title: "Valuation Payout Disbursed",
        message: `₹${payoutAmount.toLocaleString("en-IN")} transferred to ${payoutMethod} for reference ${payoutRef} (UTR: ${tx.utr_number}).`,
        type: "payment_processed",
        linkUrl: `/track?ref=${encodeURIComponent(payoutRef)}`,
      });

      toast.success(
        "Payout Disbursed (Demo)",
        `₹${payoutAmount.toLocaleString("en-IN")} settled for ${payoutBeneficiary}. UTR: ${tx.utr_number}`
      );
      setIsDisburseModalOpen(false);
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Error", "Could not process payout.");
    } finally {
      setIsSubmittingPayout(false);
    }
  };

  const handleReconcileSubmit = async () => {
    if (!selectedTxForReconcile) return;
    const utr = reconcileUtr.trim() || `UTR-2026-IMPS-${Math.floor(100000 + Math.random() * 900000)}`;
    await reconcilePayment(selectedTxForReconcile.id, utr, reconcileNotes);

    // Notify beneficiary if customer payout
    if (selectedTxForReconcile.type === "customer_payout") {
      await dispatchNotification({
        recipientRole: "customer",
        recipientName: selectedTxForReconcile.beneficiary_or_payer,
        title: "Payout Reconciled & Settled",
        message: `₹${selectedTxForReconcile.amount.toLocaleString("en-IN")} has been marked settled via ${selectedTxForReconcile.payment_method}.`,
        type: "payment_processed",
        linkUrl: `/track?ref=${encodeURIComponent(selectedTxForReconcile.related_reference)}`,
      });
    }

    toast.success("Payment Reconciled", `Transaction ${selectedTxForReconcile.transaction_number} marked completed.`);
    setSelectedTxForReconcile(null);
    setReconcileUtr("");
    setReconcileNotes("");
    loadData();
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (activeTab === "payouts" && tx.type !== "customer_payout") return false;
    if (activeTab === "store" && tx.type !== "store_order") return false;
    if (activeTab === "vendor" && tx.type !== "vendor_wholesale") return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matches =
        tx.transaction_number.toLowerCase().includes(q) ||
        tx.related_reference.toLowerCase().includes(q) ||
        tx.beneficiary_or_payer.toLowerCase().includes(q) ||
        tx.payment_method.toLowerCase().includes(q) ||
        (tx.utr_number && tx.utr_number.toLowerCase().includes(q));
      if (!matches) return false;
    }
    return true;
  });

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
        { label: "Payments & Reconciliation" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                PAYMENT_MODE=demo
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              Payment Reconciliation &amp; Disbursal Hub
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl font-display">
              Real-time audit of customer device valuation payouts, refurbished store retail receipts, and B2B vendor wholesale lot transactions.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Send className="w-4 h-4" />}
            onClick={() => setIsDisburseModalOpen(true)}
          >
            Disburse Customer Payout
          </Button>
        </div>

        {/* Demo Mode Banner */}
        <div className="bg-forest-900 rounded-xl p-4 text-white border border-forest-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-forest-800 flex items-center justify-center text-signal shrink-0 border border-forest-700">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-xs text-white uppercase tracking-wider block">
                Zero Financial Liability Sandbox Active
              </span>
              <p className="text-xs text-sage-200 mt-0.5">
                Every payout and receipt is executed with <code className="text-signal font-mono text-[11px]">is_demo: true</code> and simulated bank UTR reference numbers.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-signal bg-forest-800 px-3 py-1 rounded border border-forest-700 whitespace-nowrap">
            Real Gateway Ready
          </span>
        </div>

        {/* KPI StatCards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Inflows (Revenue)"
            value={`₹${metrics.totalInflows.toLocaleString("en-IN")}`}
            sublabel="Store orders + Wholesale lots"
            icon={<ArrowDownLeft className="w-4 h-4 text-emerald-600" />}
            isDemo={true}
          />
          <StatCard
            label="Customer Payouts Settled"
            value={`₹${metrics.customerPayoutsCompleted.toLocaleString("en-IN")}`}
            sublabel="Valuation offers disbursed"
            icon={<ArrowUpRight className="w-4 h-4 text-amber-600" />}
            isDemo={true}
          />
          <StatCard
            label="Pending Payout Queue"
            value={`₹${metrics.pendingPayouts.toLocaleString("en-IN")}`}
            sublabel="Accepted offers awaiting UTR"
            icon={<Clock className="w-4 h-4 text-charcoal-700" />}
            isDemo={true}
          />
          <StatCard
            label="Platform Net Balance"
            value={`₹${metrics.netBalance.toLocaleString("en-IN")}`}
            sublabel="Circular operating margin"
            icon={<DollarSign className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 border-b border-sage-200 overflow-x-auto pb-1 sm:border-none">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-forest-900 text-white font-bold"
                  : "bg-white text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              All Transactions ({transactions.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("payouts")}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "payouts"
                  ? "bg-forest-900 text-white font-bold"
                  : "bg-white text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              Customer Payouts ({transactions.filter((t) => t.type === "customer_payout").length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("store")}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "store"
                  ? "bg-forest-900 text-white font-bold"
                  : "bg-white text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              Store Sales ({transactions.filter((t) => t.type === "store_order").length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("vendor")}
              className={`px-3 py-1.5 text-xs font-display font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === "vendor"
                  ? "bg-forest-900 text-white font-bold"
                  : "bg-white text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              Vendor Wholesale ({transactions.filter((t) => t.type === "vendor_wholesale").length})
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference, UTR, name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-sage-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-700"
            />
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl border border-sage-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-display">
              <thead className="bg-sage-100/70 border-b border-sage-200 text-charcoal-700 font-bold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Transaction ID</th>
                  <th className="py-3 px-4">Type / Flow</th>
                  <th className="py-3 px-4">Related Reference</th>
                  <th className="py-3 px-4">Beneficiary / Payer</th>
                  <th className="py-3 px-4">Payment Method</th>
                  <th className="py-3 px-4 text-right">Amount (₹)</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-200">
                {filteredTransactions.map((tx) => {
                  const isInflow = tx.type === "store_order" || tx.type === "vendor_wholesale";

                  let typeLabel = "Customer Payout";
                  let typeVariant: "warning" | "forest" | "signal" = "warning";
                  if (tx.type === "store_order") {
                    typeLabel = "Store Sale";
                    typeVariant = "forest";
                  } else if (tx.type === "vendor_wholesale") {
                    typeLabel = "Vendor Lot";
                    typeVariant = "signal";
                  }

                  return (
                    <tr key={tx.id} className="hover:bg-sage-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-charcoal-900">
                        {tx.transaction_number}
                        <span className="text-[10px] text-charcoal-400 block font-normal">
                          {new Date(tx.created_at).toLocaleDateString("en-IN")}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <StatusPill variant={typeVariant} size="sm">
                          {typeLabel}
                        </StatusPill>
                      </td>

                      <td className="py-3.5 px-4 font-mono">
                        <span className="font-bold text-charcoal-900">{tx.related_reference}</span>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-charcoal-900">
                        {tx.beneficiary_or_payer}
                      </td>

                      <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-600">
                        <div>{tx.payment_method}</div>
                        {tx.utr_number && (
                          <span className="text-[10px] text-forest-800 font-bold block">
                            UTR: {tx.utr_number}
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono font-bold text-sm">
                        <span className={isInflow ? "text-emerald-700" : "text-charcoal-900"}>
                          {isInflow ? "+" : "-"}₹{tx.amount.toLocaleString("en-IN")}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <StatusPill
                          variant={tx.status === "completed" ? "forest" : "warning"}
                          size="sm"
                        >
                          {tx.status.toUpperCase()}
                        </StatusPill>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        {tx.status === "pending" ? (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => {
                              setSelectedTxForReconcile(tx);
                              setReconcileUtr(`UTR-2026-HDFC-${Math.floor(100000 + Math.random() * 900000)}`);
                            }}
                          >
                            Reconcile
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            leftIcon={<Printer className="w-3.5 h-3.5" />}
                            onClick={() => {
                              if (typeof window !== "undefined") window.print();
                            }}
                          >
                            Receipt
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- MODAL: DISBURSE CUSTOMER PAYOUT --- */}
      {isDisburseModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsDisburseModalOpen(false)}
          title="Disburse Device Valuation Payout"
          maxWidth="md"
        >
          <form onSubmit={handleDisburseSubmit} className="space-y-4">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs">
              <span className="font-bold text-forest-900 block">E-Waste Valuation Disbursal Protocol</span>
              <p className="text-charcoal-600 mt-0.5">
                Funds are disbursed directly to customer UPI/bank coordinates after customer accepts diagnostic inspection offer.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Pickup Reference"
                placeholder="RL-PK-88105"
                value={payoutRef}
                onChange={(e) => setPayoutRef(e.target.value)}
                required
              />

              <Input
                label="Customer Beneficiary Name"
                placeholder="Arun Verma"
                value={payoutBeneficiary}
                onChange={(e) => setPayoutBeneficiary(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Payout Amount (₹ INR)"
                type="number"
                value={payoutAmount}
                onChange={(e) => setPayoutAmount(Number(e.target.value))}
                required
              />

              <Input
                label="UPI ID / Bank Account"
                value={payoutMethod}
                onChange={(e) => setPayoutMethod(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Disbursal Ledger Remarks
              </label>
              <textarea
                rows={2}
                value={payoutNotes}
                onChange={(e) => setPayoutNotes(e.target.value)}
                className="w-full p-2 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsDisburseModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isSubmittingPayout}
                rightIcon={<Send className="w-3.5 h-3.5" />}
              >
                Disburse Payout (Demo IMPS)
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* --- MODAL: RECONCILE PENDING TRANSACTION --- */}
      {selectedTxForReconcile && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedTxForReconcile(null)}
          title={`Reconcile Transaction: ${selectedTxForReconcile.transaction_number}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs font-display">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 space-y-1">
              <div className="flex justify-between">
                <span className="text-charcoal-500">Beneficiary / Payer:</span>
                <strong className="text-charcoal-900">{selectedTxForReconcile.beneficiary_or_payer}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Reference:</span>
                <strong className="font-mono text-charcoal-900">{selectedTxForReconcile.related_reference}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Amount:</span>
                <strong className="font-mono text-forest-900 text-sm">
                  ₹{selectedTxForReconcile.amount.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <Input
              label="Bank UTR / IMPS Settlement Number"
              placeholder="e.g. UTR-2026-HDFC-881920"
              value={reconcileUtr}
              onChange={(e) => setReconcileUtr(e.target.value)}
              required
            />

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Settlement Notes
              </label>
              <textarea
                rows={2}
                placeholder="Bank statement confirmation received..."
                value={reconcileNotes}
                onChange={(e) => setReconcileNotes(e.target.value)}
                className="w-full p-2 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedTxForReconcile(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleReconcileSubmit}
              >
                Mark Transaction Completed
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardShell>
  );
}

