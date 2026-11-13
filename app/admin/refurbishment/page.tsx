"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  Trash2,
  UserCheck,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Eye,
  Camera,
  Layers,
  Wrench,
  BadgeCheck,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  Textarea,
  StatCard,
  StatusPill,
  RatingGrade,
  Modal,
  FileDropzone,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getRefurbishmentJobs,
  getTechnicians,
  getRefurbMetrics,
  assignTechnician,
  updateRepairAndParts,
  submitForQualityApproval,
  adminApproveJob,
  publishJobToStore,
  RefurbishmentJobDetail,
  TechnicianInfo,
  ReplacementPartItem,
} from "@/lib/services/refurbishment";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { ConditionGrade, RefurbStatus } from "@/types/database";

export default function AdminRefurbishmentPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [jobs, setJobs] = useState<RefurbishmentJobDetail[]>([]);
  const [technicians, setTechnicians] = useState<TechnicianInfo[]>([]);
  const [metrics, setMetrics] = useState({
    total: 3,
    inRepair: 1,
    qcPending: 1,
    approved: 1,
    published: 0,
  });
  const [activeTab, setActiveTab] = useState<"all" | "active" | "qc_pending" | "approved" | "published">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal 1: Repair Details & Parts Accounting
  const [repairModalJob, setRepairModalJob] = useState<RefurbishmentJobDetail | null>(null);
  const [selectedTechId, setSelectedTechId] = useState("");
  const [repairReqs, setRepairReqs] = useState("");
  const [partsList, setPartsList] = useState<Array<{ part_name: string; cost: number; supplier: string }>>([]);
  const [laborCost, setLaborCost] = useState<number>(800);
  const [repairStatus, setRepairStatus] = useState<RefurbStatus>("in_repair");

  // Modal 2: Quality Checklist & Submit for QC
  const [qcModalJob, setQcModalJob] = useState<RefurbishmentJobDetail | null>(null);
  const [qcChecklist, setQcChecklist] = useState<Record<string, boolean>>({});
  const [afterPhotos, setAfterPhotos] = useState<string[]>([]);

  // Modal 3: Admin Quality Approval Gate
  const [approvalModalJob, setApprovalModalJob] = useState<RefurbishmentJobDetail | null>(null);
  const [approvalGrade, setApprovalGrade] = useState<ConditionGrade>("A");
  const [approvalNotes, setApprovalNotes] = useState("");

  // Modal 4: Publish to Refurbished Store
  const [publishModalJob, setPublishModalJob] = useState<RefurbishmentJobDetail | null>(null);
  const [publishTitle, setPublishTitle] = useState("");
  const [publishSlug, setPublishSlug] = useState("");
  const [publishOriginalPrice, setPublishOriginalPrice] = useState<number>(75000);
  const [publishSellingPrice, setPublishSellingPrice] = useState<number>(24999);
  const [publishWarranty, setPublishWarranty] = useState<number>(12);
  const [publishInventory, setPublishInventory] = useState<number>(3);
  const [publishSpecs, setPublishSpecs] = useState<Record<string, string>>({
    Processor: "Intel Core i5 / Apple M1",
    Memory: "16GB RAM",
    Storage: "512GB NVMe SSD",
    Display: '14.0" FHD / Retina Display',
    Battery: "Tested >88% Health Capacity",
    OS: "Factory Verified Clean Installation",
  });
  const [publishHistoryText, setPublishHistoryText] = useState("");
  const [publishImages, setPublishImages] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    const [jList, tList, m] = await Promise.all([
      getRefurbishmentJobs(),
      getTechnicians(),
      getRefurbMetrics(),
    ]);
    setJobs(jList);
    setTechnicians(tList);
    setMetrics(m);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  // Open Repair Details Modal
  const openRepairModal = (job: RefurbishmentJobDetail) => {
    setRepairModalJob(job);
    setSelectedTechId(job.technician_id || technicians[0]?.id || "");
    setRepairReqs(job.repair_requirements || "");
    setPartsList(
      job.replacement_parts.map((p) => ({
        part_name: p.part_name,
        cost: p.cost,
        supplier: p.supplier,
      }))
    );
    setLaborCost(job.labor_cost || 800);
    setRepairStatus(job.status === "queued" ? "in_repair" : job.status);
  };

  const handleSaveRepair = async () => {
    if (!repairModalJob) return;
    setIsSubmitting(true);
    try {
      const tech = technicians.find((t) => t.id === selectedTechId);
      if (tech) {
        await assignTechnician(repairModalJob.id, tech.id, tech.name);
      }
      await updateRepairAndParts(
        repairModalJob.id,
        repairReqs,
        partsList,
        laborCost,
        repairStatus
      );
      toast.success("Repair Job Updated", `${repairModalJob.device_title} repair details saved.`);
      setRepairModalJob(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not update repair job.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open QC Checklist Modal
  const openQcModal = (job: RefurbishmentJobDetail) => {
    setQcModalJob(job);
    setQcChecklist(
      Object.keys(job.quality_checklist).length > 0
        ? { ...job.quality_checklist }
        : {
            "Display Backlight Uniformity & Zero Dead Pixels": true,
            "Keyboard & Touch Actuation (100% Tested)": true,
            "Battery Charge Cycling (>85% Retention)": true,
            "12-Hour Continuous Memory & Thermal Stress": true,
            "Ports, Wi-Fi & Bluetooth Radios": true,
            "NIST 800-88 Cryptographic Storage Wipe": true,
          }
    );
    setAfterPhotos(
      job.after_images.length > 0
        ? job.after_images
        : [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
          ]
    );
  };

  const handleSubmitQc = async () => {
    if (!qcModalJob) return;
    setIsSubmitting(true);
    try {
      await submitForQualityApproval(qcModalJob.id, qcChecklist, afterPhotos);
      toast.success(
        "Submitted for QC Approval",
        `${qcModalJob.device_title} advanced to QC Pending. Awaiting administrator approval.`
      );
      setQcModalJob(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not submit for QC.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Approval Modal
  const openApprovalModal = (job: RefurbishmentJobDetail) => {
    setApprovalModalJob(job);
    setApprovalGrade(job.condition_grade || "A");
    setApprovalNotes(job.qc_notes || "All bench quality tests verified. Meets Grade A certified retail criteria.");
  };

  const handleAdminApproval = async (approved: boolean) => {
    if (!approvalModalJob) return;
    setIsSubmitting(true);
    try {
      await adminApproveJob(
        approvalModalJob.id,
        approved,
        approvalNotes,
        approvalGrade,
        user?.fullName || "Dr. Vikram Seth (Platform Administrator)"
      );
      toast.success(
        approved ? "Quality Approved" : "Job Rejected",
        `${approvalModalJob.device_title} marked as ${approved ? `Approved (Grade ${approvalGrade})` : "Rejected"}.`
      );
      setApprovalModalJob(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not process approval.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Publish to Store Modal
  const openPublishModal = (job: RefurbishmentJobDetail) => {
    setPublishModalJob(job);
    setPublishTitle(`${job.brand} ${job.model} (${job.condition_grade ? `Grade ${job.condition_grade}` : "Refurbished"})`);
    setPublishSlug(`${job.brand.toLowerCase()}-${job.model.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`);
    setPublishOriginalPrice(78000);
    setPublishSellingPrice(24999);
    setPublishWarranty(12);
    setPublishInventory(2);
    setPublishImages(
      job.after_images.length > 0
        ? job.after_images
        : [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
          ]
    );

    // Auto-generate comprehensive refurbishment history from parts and notes
    const partsSummary = job.replacement_parts.map((p) => p.part_name).join(", ");
    setPublishHistoryText(
      `Intake bench diagnostics verified pristine logic board and display. Installed ${
        partsSummary || "new OEM thermal interface components"
      }. Total repair and component rework cost of ₹${(
        job.total_parts_cost + job.labor_cost
      ).toLocaleString("en-IN")}. Successfully completed 12-hour continuous thermal load stress test with zero throttling. Cryptographically sanitized and genuine OS re-installed.`
    );
  };

  const handlePublishToStore = async () => {
    if (!publishModalJob) return;
    setIsSubmitting(true);
    try {
      const prod = await publishJobToStore({
        jobId: publishModalJob.id,
        title: publishTitle,
        slug: publishSlug,
        brand: publishModalJob.brand,
        model: publishModalJob.model,
        condition_grade: publishModalJob.condition_grade || "A",
        specs: publishSpecs,
        refurbishment_history: publishHistoryText,
        original_price: publishOriginalPrice,
        selling_price: publishSellingPrice,
        warranty_months: publishWarranty,
        inventory_count: publishInventory,
        images: publishImages,
      });

      toast.success(
        "Published to Store Catalog",
        `${publishTitle} is now live on the ReLoop Refurbished Store!`
      );
      setPublishModalJob(null);
      loadData();
    } catch (err) {
      toast.error("Publishing Failed", "Could not publish product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.device_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.technician_name && job.technician_name.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeTab === "active")
      return job.status === "queued" || job.status === "in_repair" || job.status === "testing";
    if (activeTab === "qc_pending") return job.status === "qc_pending";
    if (activeTab === "approved") return job.status === "approved" && !job.is_published;
    if (activeTab === "published") return job.is_published;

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
        { label: "Refurbishment & Store" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Certified Refurbishment Workshop (Section 7.3)
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Refurbishment QC & Store Publishing
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Track technician rework, replacement parts cost accounting, multi-point QC checklists, admin approval gates, and catalog publishing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/store" target="_blank">
              <Button variant="outline" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                View Public Store
              </Button>
            </Link>
          </div>
        </div>

        {/* Real-time Workshop KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active Workshop Jobs"
            value={metrics.inRepair}
            sublabel="In repair / thermal stress testing"
            icon={<Wrench className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Awaiting Admin QC Approval"
            value={metrics.qcPending}
            sublabel="Technician checklists complete"
            icon={<Clock className="w-4 h-4 text-signal" />}
          />
          <StatCard
            label="Ready to Publish"
            value={metrics.approved}
            sublabel="Grade certified; awaiting catalog push"
            icon={<ShieldCheck className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Live in Store Catalog"
            value={metrics.published + 3}
            sublabel="Consumer refurbished listings"
            icon={<ShoppingBag className="w-4 h-4 text-forest-700" />}
          />
        </div>

        {/* Search and Tabs */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search by device, brand, or technician..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: "all", label: "All Jobs" },
                { id: "active", label: "Active Repairs" },
                { id: "qc_pending", label: "QC Pending", badge: metrics.qcPending },
                { id: "approved", label: "Ready to Publish", badge: metrics.approved },
                { id: "published", label: "Published to Store" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "bg-forest-700 text-white shadow-xs"
                      : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.badge && tab.badge > 0 ? (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-signal text-charcoal-900">
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Refurbishment Jobs Cards Grid */}
        <div className="space-y-4">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4 hover:border-sage-300 transition-all text-xs"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sage-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-bold text-forest-800">
                      {job.id}
                    </span>
                    <StatusPill
                      variant={
                        job.is_published
                          ? "success"
                          : job.status === "approved"
                          ? "forest"
                          : job.status === "qc_pending"
                          ? "warning"
                          : "info"
                      }
                      size="sm"
                    >
                      {job.is_published ? "Published to Store" : job.status}
                    </StatusPill>
                    {job.condition_grade && (
                      <RatingGrade grade={job.condition_grade} size="sm" />
                    )}
                    <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-charcoal-800 border border-sage-200">
                      {job.category_name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-charcoal-500">
                    <UserCheck className="w-3.5 h-3.5 text-forest-700" />
                    <span>Technician: <strong className="text-charcoal-800">{job.technician_name || "Unassigned"}</strong></span>
                  </div>
                </div>

                {/* Device Title & Requirements */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Device Unit</span>
                    <h3 className="font-display font-bold text-base text-charcoal-900">
                      {job.device_title}
                    </h3>
                    <p className="text-charcoal-600 text-[11px] leading-relaxed pt-1">
                      {job.repair_requirements}
                    </p>
                  </div>

                  {/* Parts & Cost Accounting (Section 7.3) */}
                  <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-charcoal-500 uppercase font-bold">
                        Cost Accounting
                      </span>
                      <span className="font-mono font-bold text-forest-900 text-xs">
                        Total: ₹{(job.total_parts_cost + job.labor_cost).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="text-[11px] space-y-1">
                      <div className="flex justify-between text-charcoal-600">
                        <span>Replacement Components ({job.replacement_parts.length}):</span>
                        <span className="font-mono">₹{job.total_parts_cost.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-charcoal-600">
                        <span>Technician Bench Labor:</span>
                        <span className="font-mono">₹{job.labor_cost.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    {job.replacement_parts.length > 0 && (
                      <div className="pt-1 border-t border-sage-200 text-[10px] text-charcoal-500 font-mono truncate">
                        Parts: {job.replacement_parts.map((p) => p.part_name).join(", ")}
                      </div>
                    )}
                  </div>

                  {/* Quality Checklist Status */}
                  <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 space-y-2">
                    <span className="text-[10px] font-mono text-charcoal-500 uppercase font-bold block">
                      Quality Control (QC Gate)
                    </span>

                    {Object.keys(job.quality_checklist).length > 0 ? (
                      <div className="space-y-1 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="text-charcoal-700">Checklist Completion:</span>
                          <span className="font-bold text-forest-800 font-mono">
                            {Object.values(job.quality_checklist).filter(Boolean).length}/
                            {Object.keys(job.quality_checklist).length} Passed
                          </span>
                        </div>
                        {job.qc_approved_by && (
                          <div className="text-[10px] text-charcoal-500">
                            Approved by: {job.qc_approved_by.split(" ")[0]} {job.qc_approved_by.split(" ")[1]}
                          </div>
                        )}
                        {job.qc_notes && (
                          <p className="text-[10px] text-charcoal-600 italic truncate">
                            &quot;{job.qc_notes}&quot;
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="text-[11px] text-charcoal-500 py-2">
                        Quality test checklist pending technician submission.
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="pt-3 border-t border-sage-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-[11px] text-charcoal-500 font-mono">
                    Created: {new Date(job.created_at).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                    {job.published_product_slug && (
                      <span className="text-forest-700 ml-2 font-bold">
                        · Live Slug: {job.published_product_slug}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Action 1: Repair & Parts Details */}
                    {!job.is_published && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openRepairModal(job)}
                        leftIcon={<Wrench className="w-3.5 h-3.5" />}
                      >
                        Repair & Parts
                      </Button>
                    )}

                    {/* Action 2: Quality Checklist */}
                    {(job.status === "in_repair" || job.status === "testing" || job.status === "qc_pending") && (
                      <Button
                        size="sm"
                        variant={job.status === "qc_pending" ? "outline" : "primary"}
                        onClick={() => openQcModal(job)}
                        leftIcon={<ShieldCheck className="w-3.5 h-3.5" />}
                      >
                        {job.status === "qc_pending" ? "Review QC Checklist" : "Complete QC & Test"}
                      </Button>
                    )}

                    {/* Action 3: Admin Approval Gate */}
                    {job.status === "qc_pending" && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => openApprovalModal(job)}
                        leftIcon={<BadgeCheck className="w-3.5 h-3.5" />}
                      >
                        Admin QC Approval
                      </Button>
                    )}

                    {/* Action 4: Publish to Store (Only for Approved non-published jobs) */}
                    {job.status === "approved" && !job.is_published && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => openPublishModal(job)}
                        className="bg-forest-800 hover:bg-forest-900"
                        leftIcon={<ShoppingBag className="w-3.5 h-3.5 text-signal" />}
                      >
                        Publish to Store Catalog
                      </Button>
                    )}

                    {/* Action 5: View Live on Store */}
                    {job.is_published && (
                      <Link href="/store" target="_blank">
                        <Button
                          size="sm"
                          variant="outline"
                          rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
                        >
                          View in Store
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-xs text-charcoal-500 bg-white border border-sage-200 rounded-xl p-8">
              No refurbishment jobs found matching this category.
            </div>
          )}
        </div>

        {/* Modal 1: Repair Details & Replacement Parts Accounting */}
        {repairModalJob && (
          <Modal
            isOpen={true}
            onClose={() => setRepairModalJob(null)}
            title="Refurbishment Rework & Parts Accounting"
            description={`Log repair components and labor costs for ${repairModalJob.device_title}`}
            maxWidth="lg"
          >
            <div className="space-y-4 pt-2 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Assigned Lead Technician *"
                  options={technicians.map((t) => ({
                    value: t.id,
                    label: `${t.name} (${t.specialization.split(",")[0]})`,
                  }))}
                  value={selectedTechId}
                  onChange={(e) => setSelectedTechId(e.target.value)}
                />

                <Select
                  label="Rework Stage *"
                  options={[
                    { value: "in_repair", label: "In Active Repair" },
                    { value: "testing", label: "12-Hour Continuous Bench Testing" },
                  ]}
                  value={repairStatus}
                  onChange={(e) => setRepairStatus(e.target.value as any)}
                />
              </div>

              <Textarea
                label="Repair Requirements & Engineering Procedure *"
                value={repairReqs}
                onChange={(e) => setRepairReqs(e.target.value)}
                rows={2}
                placeholder="Describe component replacements, micro-soldering, thermal cleaning..."
              />

              {/* Replacement Parts Accounting (Section 7.3) */}
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-charcoal-900 text-xs">
                    Replacement Parts Incurred
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setPartsList([
                        ...partsList,
                        { part_name: "", cost: 500, supplier: "OEM Authorized Distributor" },
                      ])
                    }
                    leftIcon={<Plus className="w-3.5 h-3.5" />}
                  >
                    Add Component Part
                  </Button>
                </div>

                {partsList.map((part, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center bg-white p-2.5 rounded-lg border border-sage-200">
                    <div className="col-span-6">
                      <input
                        type="text"
                        placeholder="Part Name (e.g. OEM Hinge Bracket, Thermal Paste)"
                        value={part.part_name}
                        onChange={(e) => {
                          const updated = [...partsList];
                          updated[idx].part_name = e.target.value;
                          setPartsList(updated);
                        }}
                        className="w-full text-xs p-1.5 border border-sage-300 rounded"
                      />
                    </div>
                    <div className="col-span-3">
                      <input
                        type="number"
                        placeholder="Cost (₹)"
                        value={part.cost}
                        onChange={(e) => {
                          const updated = [...partsList];
                          updated[idx].cost = parseInt(e.target.value) || 0;
                          setPartsList(updated);
                        }}
                        className="w-full text-xs p-1.5 border border-sage-300 rounded font-mono"
                      />
                    </div>
                    <div className="col-span-2 text-right">
                      <span className="font-mono text-xs font-bold text-forest-800">
                        ₹{part.cost}
                      </span>
                    </div>
                    <div className="col-span-1 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...partsList];
                          updated.splice(idx, 1);
                          setPartsList(updated);
                        }}
                        className="text-status-error-text hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="pt-2 flex justify-between items-center text-xs font-mono font-bold border-t border-sage-200">
                  <span>Total Incurred Parts Cost:</span>
                  <span className="text-forest-900 text-sm">
                    ₹{partsList.reduce((acc, p) => acc + p.cost, 0).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <Input
                type="number"
                label="Allocated Technician Labor Cost (₹ INR) *"
                value={laborCost}
                onChange={(e) => setLaborCost(parseInt(e.target.value) || 0)}
                className="font-mono"
              />

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button variant="outline" size="sm" onClick={() => setRepairModalJob(null)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleSaveRepair} isLoading={isSubmitting}>
                  Save Repair Record
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal 2: Quality Test Checklist & Submit for QC */}
        {qcModalJob && (
          <Modal
            isOpen={true}
            onClose={() => setQcModalJob(null)}
            title="Quality Test Checklist & QC Submission"
            description={`Multi-point testing protocol for ${qcModalJob.device_title}`}
            maxWidth="lg"
          >
            <div className="space-y-4 pt-2 text-xs">
              <div className="bg-white p-4 rounded-xl border border-sage-200 space-y-3">
                <span className="font-display font-bold text-charcoal-900 text-sm block">
                  Mandatory Multi-Point Test Protocol
                </span>

                <div className="space-y-2.5">
                  {Object.entries(qcChecklist).map(([checkTitle, isPassed]) => (
                    <label
                      key={checkTitle}
                      className="flex items-center justify-between p-2.5 rounded-lg border border-sage-200 hover:bg-sage-50/50 cursor-pointer transition-colors"
                    >
                      <span className="text-charcoal-800 font-medium">{checkTitle}</span>
                      <input
                        type="checkbox"
                        checked={isPassed}
                        onChange={(e) =>
                          setQcChecklist({ ...qcChecklist, [checkTitle]: e.target.checked })
                        }
                        className="w-4 h-4 rounded text-forest-700 focus:ring-forest-500"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* After-Repair Photos */}
              <div>
                <FileDropzone
                  label="Upload After-Repair Proof Photos"
                  helperText="Upload photographs of pristine display, clean casing, and serial sticker."
                  maxFiles={2}
                  files={afterPhotos.map((url, idx) => ({
                    id: `aft-${idx}`,
                    previewUrl: url,
                    name: `after-repair-${idx + 1}.jpg`,
                  }))}
                  onChange={(items) => setAfterPhotos(items.map((i) => i.previewUrl))}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button variant="outline" size="sm" onClick={() => setQcModalJob(null)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleSubmitQc} isLoading={isSubmitting}>
                  Submit for Admin Quality Approval
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal 3: Admin Quality Approval Gate */}
        {approvalModalJob && (
          <Modal
            isOpen={true}
            onClose={() => setApprovalModalJob(null)}
            title="Admin Quality Approval Gate (Section 7.3)"
            description={`Final quality sign-off for ${approvalModalJob.device_title}`}
            maxWidth="md"
          >
            <div className="space-y-4 pt-2 text-xs">
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-200 space-y-2">
                <span className="font-bold text-charcoal-900 block text-sm">
                  Technician Rework Summary
                </span>
                <p className="text-charcoal-600">
                  Technician: <strong>{approvalModalJob.technician_name}</strong> · Total Rework Cost: ₹{(approvalModalJob.total_parts_cost + approvalModalJob.labor_cost).toLocaleString("en-IN")}
                </p>
                <p className="text-charcoal-600">
                  Passed {Object.values(approvalModalJob.quality_checklist).filter(Boolean).length} of {Object.keys(approvalModalJob.quality_checklist).length} quality checklist tests.
                </p>
              </div>

              <Select
                label="Assign Final Condition Grade *"
                options={[
                  { value: "A", label: "Grade A — Flawless / Like New (Minimal micro-abrasion)" },
                  { value: "B", label: "Grade B — Minor Cosmetic Wear (Fully functional, scuffed casing)" },
                  { value: "C", label: "Grade C — Noticeable Wear (Priced for maximum budget access)" },
                ]}
                value={approvalGrade}
                onChange={(e) => setApprovalGrade(e.target.value as any)}
              />

              <Textarea
                label="Admin Quality Assessment Sign-Off Notes *"
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                rows={3}
                placeholder="Confirm thermal profiles, memory burn-in tests, and grade justification..."
              />

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setApprovalModalJob(null)}
                >
                  Cancel
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="text-status-error-text hover:bg-status-error-bg"
                    onClick={() => handleAdminApproval(false)}
                    isLoading={isSubmitting}
                    leftIcon={<XCircle className="w-3.5 h-3.5" />}
                  >
                    Reject & Rework
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => handleAdminApproval(true)}
                    isLoading={isSubmitting}
                    leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  >
                    Approve for Catalog Publishing
                  </Button>
                </div>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal 4: Publish to Refurbished Store Catalog (Section 7.3) */}
        {publishModalJob && (
          <Modal
            isOpen={true}
            onClose={() => setPublishModalJob(null)}
            title="Publish to Consumer Refurbished Store"
            description={`Configure public listing parameters for ${publishModalJob.device_title}`}
            maxWidth="xl"
          >
            <div className="space-y-4 pt-2 text-xs max-h-[75vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <Input
                    label="Public Product Title *"
                    value={publishTitle}
                    onChange={(e) => setPublishTitle(e.target.value)}
                  />
                </div>

                <Input
                  label="URL Slug *"
                  value={publishSlug}
                  onChange={(e) => setPublishSlug(e.target.value)}
                  className="font-mono"
                />

                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    label="Original Price (₹)"
                    value={publishOriginalPrice}
                    onChange={(e) => setPublishOriginalPrice(parseInt(e.target.value) || 0)}
                    className="font-mono"
                  />
                  <Input
                    type="number"
                    label="Selling Price (₹) *"
                    value={publishSellingPrice}
                    onChange={(e) => setPublishSellingPrice(parseInt(e.target.value) || 0)}
                    className="font-mono font-bold text-forest-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Select
                    label="Warranty Coverage *"
                    options={[
                      { value: "6", label: "6 Months Comprehensive Warranty" },
                      { value: "12", label: "12 Months Comprehensive Warranty" },
                      { value: "24", label: "24 Months Extended Warranty" },
                    ]}
                    value={publishWarranty.toString()}
                    onChange={(e) => setPublishWarranty(parseInt(e.target.value) || 12)}
                  />

                  <Input
                    type="number"
                    min={1}
                    label="Available Inventory Units *"
                    value={publishInventory}
                    onChange={(e) => setPublishInventory(parseInt(e.target.value) || 1)}
                    className="font-mono"
                  />
                </div>
              </div>

              {/* Generated Refurbishment History (Section 7.3) */}
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-200 space-y-2">
                <span className="font-display font-bold text-charcoal-900 text-xs block">
                  Generated Refurbishment History Narrative (Publicly Disclosed on Store)
                </span>
                <Textarea
                  value={publishHistoryText}
                  onChange={(e) => setPublishHistoryText(e.target.value)}
                  rows={3}
                  className="bg-white"
                  helperText="Transparently discloses all replacement components, thermal servicing, and memory stress tests performed."
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPublishModalJob(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handlePublishToStore}
                  isLoading={isSubmitting}
                  leftIcon={<ShoppingBag className="w-4 h-4 text-signal" />}
                >
                  Publish Live to Store Catalog
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardShell>
  );
}

