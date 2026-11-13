"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Search,
  FileText,
  MapPin,
  Mail,
  Phone,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  Textarea,
  StatusPill,
  Modal,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getVendorApplications,
  verifyVendor,
  rejectVendor,
  VendorApplication,
} from "@/lib/services/admin";
import { getAdminNavItems } from "@/components/features/admin/adminNav";

export default function AdminVendorsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [vendors, setVendors] = useState<VendorApplication[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"pending" | "verified" | "rejected">("pending");

  // Review Modal State
  const [selectedVendor, setSelectedVendor] = useState<VendorApplication | null>(null);
  const [verificationNotes, setVerificationNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const loadData = async () => {
    const list = await getVendorApplications();
    setVendors(list);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const openReviewModal = (vendor: VendorApplication) => {
    setSelectedVendor(vendor);
    setVerificationNotes(vendor.verification_notes || "");
  };

  const handleApprove = async () => {
    if (!selectedVendor) return;
    setIsProcessing(true);
    try {
      await verifyVendor(
        selectedVendor.id,
        user?.fullName || "Dr. Vikram Seth",
        verificationNotes || "GST registration, premises, and trade license verified."
      );
      toast.success(
        "Vendor Approved",
        `${selectedVendor.business_name} has been verified. Bulk lots purchasing unlocked.`
      );
      setSelectedVendor(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not verify vendor.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedVendor) return;
    if (!verificationNotes.trim()) {
      toast.error("Reason Required", "Please provide a reason note explaining the rejection.");
      return;
    }
    setIsProcessing(true);
    try {
      await rejectVendor(
        selectedVendor.id,
        verificationNotes,
        user?.fullName || "Dr. Vikram Seth"
      );
      toast.info(
        "Vendor Rejected",
        `${selectedVendor.business_name} application marked as rejected.`
      );
      setSelectedVendor(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not reject vendor.");
    } finally {
      setIsProcessing(false);
    }
  };

  const pendingCount = vendors.filter((v) => v.verification_status === "pending").length;
  const verifiedCount = vendors.filter((v) => v.verification_status === "verified").length;
  const rejectedCount = vendors.filter((v) => v.verification_status === "rejected").length;

  const filteredVendors = vendors.filter((v) => {
    const matchesTab = v.verification_status === activeTab;
    const matchesSearch =
      v.business_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.registration_no.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.contact_person.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const navItems = getAdminNavItems(pendingCount);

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
        { label: "Vendor Verification" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                B2B Procurement Governance
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Vendor Verification & Approvals
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Audit corporate registration, GST credentials, and physical workshop premises before unlocking wholesale bulk lots procurement.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {pendingCount} Pending Review
            </span>
          </div>
        </div>

        {/* Search and Tabs Bar */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search by business name, GST number, or contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <button
                onClick={() => setActiveTab("pending")}
                className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "pending"
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                <span>Pending Verification</span>
                {pendingCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-signal text-charcoal-900">
                    {pendingCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("verified")}
                className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "verified"
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                <span>Verified Vendors ({verifiedCount})</span>
              </button>

              <button
                onClick={() => setActiveTab("rejected")}
                className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "rejected"
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                <span>Rejected ({rejectedCount})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Vendor Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.length > 0 ? (
            filteredVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4 hover:border-sage-300 transition-all text-xs"
              >
                <div className="flex items-start justify-between pb-3 border-b border-sage-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                      {vendor.business_type}
                    </span>
                    <h3 className="font-display font-bold text-base text-charcoal-900">
                      {vendor.business_name}
                    </h3>
                  </div>
                  <StatusPill
                    variant={
                      vendor.verification_status === "verified"
                        ? "success"
                        : vendor.verification_status === "pending"
                        ? "warning"
                        : "error"
                    }
                    size="sm"
                  >
                    {vendor.verification_status}
                  </StatusPill>
                </div>

                <div className="space-y-2 text-charcoal-600">
                  <div className="bg-sage-50 p-2.5 rounded-lg border border-sage-200 font-mono text-[11px]">
                    <span className="text-charcoal-400 block text-[10px] uppercase">GSTIN / Registration</span>
                    <strong className="text-charcoal-900">{vendor.registration_no}</strong>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span>{vendor.address}, {vendor.city}, {vendor.state}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span>{vendor.contact_person} ({vendor.email})</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                      <span>{vendor.phone}</span>
                    </div>
                  </div>
                </div>

                {vendor.verification_notes && (
                  <div className="bg-sage-50/70 p-2.5 rounded-lg border border-sage-200 text-[11px] text-charcoal-600">
                    <strong className="text-charcoal-800 block text-[10px] uppercase">Verification Log:</strong>
                    {vendor.verification_notes}
                  </div>
                )}

                <div className="pt-3 border-t border-sage-100 flex items-center justify-between">
                  <span className="text-[10px] text-charcoal-400 font-mono">
                    Applied: {new Date(vendor.applied_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                  </span>

                  <Button
                    size="sm"
                    variant={vendor.verification_status === "pending" ? "primary" : "outline"}
                    onClick={() => openReviewModal(vendor)}
                    className="text-xs"
                  >
                    {vendor.verification_status === "pending" ? "Review & Verify" : "View Record"}
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-xs text-charcoal-500 bg-white border border-sage-200 rounded-xl p-8">
              No vendors found in this category.
            </div>
          )}
        </div>

        {/* Modal: Review & Verify Vendor */}
        {selectedVendor && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedVendor(null)}
            title="Vendor Credential Verification"
            description={`Audit business identity for ${selectedVendor.business_name}`}
            maxWidth="md"
          >
            <div className="space-y-4 pt-2 text-xs">
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm text-charcoal-900">
                    {selectedVendor.business_name}
                  </span>
                  <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-sage-200 font-bold">
                    {selectedVendor.business_type}
                  </span>
                </div>
                <div className="text-charcoal-700 space-y-1">
                  <p>
                    <strong>GST / Tax ID:</strong> <span className="font-mono text-forest-800 font-bold">{selectedVendor.registration_no}</span>
                  </p>
                  <p>
                    <strong>Premises Address:</strong> {selectedVendor.address}, {selectedVendor.city}, {selectedVendor.state}
                  </p>
                  <p>
                    <strong>Contact:</strong> {selectedVendor.contact_person} ({selectedVendor.phone} · {selectedVendor.email})
                  </p>
                </div>
              </div>

              <Textarea
                label="Verification Assessment Notes *"
                placeholder="Record GST verification status, trade license inspection, or rejection reason..."
                value={verificationNotes}
                onChange={(e) => setVerificationNotes(e.target.value)}
                rows={3}
                helperText="This assessment note will be logged to platform audit logs and shown on the vendor profile."
              />

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedVendor(null)}
                >
                  Cancel
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-status-error-text hover:bg-status-error-bg"
                    onClick={handleReject}
                    isLoading={isProcessing}
                    leftIcon={<XCircle className="w-3.5 h-3.5" />}
                  >
                    Reject Application
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={handleApprove}
                    isLoading={isProcessing}
                    leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  >
                    Approve & Unlock Portal
                  </Button>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardShell>
  );
}

