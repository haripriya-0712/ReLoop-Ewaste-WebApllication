"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Recycle,
  Plus,
  ShieldCheck,
  FileCheck2,
  Building2,
  Truck,
  Scale,
  Printer,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info,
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
  getStoredRecyclingRecords,
  getStoredRecyclingPartners,
  createRecyclingManifest,
  updateManifestStatus,
  issueDestructionCertificate,
  enrollRecyclingPartner,
  DetailedRecyclingRecord,
} from "@/lib/services/recycling";
import { RecyclingPartner, RecyclingStatus } from "@/types/database";

export default function AdminRecyclingPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [activeTab, setActiveTab] = useState<"manifests" | "certificates" | "partners">("manifests");

  // Live Data States
  const [records, setRecords] = useState<DetailedRecyclingRecord[]>([]);
  const [partners, setPartners] = useState<RecyclingPartner[]>([]);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedPartnerId, setSelectedPartnerId] = useState("");
  const [materialType, setMaterialType] = useState("High-Grade E-Waste Shred (PCBs & Gold Pins)");
  const [hazardClass, setHazardClass] = useState<"Non-Hazardous" | "Hazardous (Lithium / CRT)" | "Toxic Metal">("Non-Hazardous");
  const [netWeightKg, setNetWeightKg] = useState<number>(120);
  const [totalUnits, setTotalUnits] = useState<number>(45);
  const [carrierName, setCarrierName] = useState("TransClean Industrial Logistics");
  const [vehicleNumber, setVehicleNumber] = useState("KA-04-EV-8821");
  const [manifestNotes, setManifestNotes] = useState("");
  const [isSubmittingManifest, setIsSubmittingManifest] = useState(false);

  // Custody Drawer State
  const [activeCustodyRecord, setActiveCustodyRecord] = useState<DetailedRecyclingRecord | null>(null);

  // Issue Certificate Modal State
  const [certRecord, setCertRecord] = useState<DetailedRecyclingRecord | null>(null);
  const [certOfficer, setCertOfficer] = useState("M. N. Natarajan, Lead Metallurgist (Reg # MET-8812)");
  const [certCopper, setCertCopper] = useState<number>(0);
  const [certGold, setCertGold] = useState<number>(0);
  const [certSilver, setCertSilver] = useState<number>(0);

  // View Certificate Modal State
  const [viewingCertificate, setViewingCertificate] = useState<DetailedRecyclingRecord | null>(null);

  // Enroll Partner Modal State
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [newPartnerName, setNewPartnerName] = useState("");
  const [newPartnerType, setNewPartnerType] = useState("Pyrometallurgical Copper/Precious Smelter");
  const [newPartnerCerts, setNewPartnerCerts] = useState("R2v3 Certified, CPCB Authorized, ISO 14001:2015");
  const [newPartnerMaterials, setNewPartnerMaterials] = useState("High-Grade PCBs, Swollen Lithium Cells");
  const [newPartnerContact, setNewPartnerContact] = useState("");
  const [newPartnerCity, setNewPartnerCity] = useState("Bengaluru");

  const loadData = () => {
    const recs = getStoredRecyclingRecords();
    const parts = getStoredRecyclingPartners();
    setRecords(recs);
    setPartners(parts);
    if (parts.length > 0 && !selectedPartnerId) {
      setSelectedPartnerId(parts[0].id);
    }
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();

    const handleSync = () => loadData();
    window.addEventListener("reloop_recycling_updated", handleSync);
    return () => window.removeEventListener("reloop_recycling_updated", handleSync);
  }, []);

  // Handle Create Manifest
  const handleCreateManifestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartnerId) {
      toast.error("Partner Required", "Please select an authorized recycling partner facility.");
      return;
    }

    setIsSubmittingManifest(true);
    try {
      const created = await createRecyclingManifest({
        partnerId: selectedPartnerId,
        materialType,
        hazardClass,
        weightKg: Number(netWeightKg),
        totalUnits: Number(totalUnits),
        carrierName,
        vehicleNumber,
        notes: manifestNotes,
      });

      toast.success(
        "Manifest Generated",
        `Electronic manifest ${created.manifest_number} created with initial custody weight.`
      );
      setIsCreateModalOpen(false);
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Error", "Could not create recycling manifest.");
    } finally {
      setIsSubmittingManifest(false);
    }
  };

  // Handle Advance Status
  const handleAdvanceStatus = async (record: DetailedRecyclingRecord, nextStatus: RecyclingStatus) => {
    await updateManifestStatus(record.id, nextStatus, undefined, user?.fullName || "Dr. Vikram Seth");
    toast.success("Custody Updated", `Manifest ${record.manifest_number} advanced to ${nextStatus.toUpperCase()}`);
    loadData();
    // Update active drawer if open
    const updated = getStoredRecyclingRecords().find((r) => r.id === record.id);
    if (updated) setActiveCustodyRecord(updated);
  };

  // Handle Open Issue Certificate Modal
  const handleOpenCertModal = (record: DetailedRecyclingRecord) => {
    setCertRecord(record);
    setCertCopper(Math.round(record.weight_kg * 0.2 * 10) / 10);
    setCertGold(Math.round(record.weight_kg * 0.28 * 10) / 10);
    setCertSilver(Math.round(record.weight_kg * 0.95 * 10) / 10);
  };

  const handleIssueCertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certRecord) return;

    await issueDestructionCertificate(certRecord.id, {
      officerName: certOfficer,
      copperKg: Number(certCopper),
      goldGrams: Number(certGold),
      silverGrams: Number(certSilver),
    });

    toast.success(
      "Certificate Issued",
      `Certificate of Destruction issued for manifest ${certRecord.manifest_number}.`
    );
    setCertRecord(null);
    loadData();
    const updated = getStoredRecyclingRecords().find((r) => r.id === certRecord.id);
    if (updated) setViewingCertificate(updated);
  };

  // Handle Enroll Partner
  const handleEnrollPartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartnerName.trim()) {
      toast.error("Name Required", "Please enter partner facility name.");
      return;
    }

    const created = await enrollRecyclingPartner({
      name: newPartnerName,
      facility_type: newPartnerType,
      certifications: newPartnerCerts.split(",").map((c) => c.trim()).filter(Boolean),
      accepted_materials: newPartnerMaterials.split(",").map((m) => m.trim()).filter(Boolean),
      contact_person: newPartnerContact || "Authorized Compliance Manager",
      city: newPartnerCity,
    });

    toast.success(
      "Partner Facility Enrolled",
      `${created.name} registered under authorized downstream roster.`
    );
    setIsEnrollModalOpen(false);
    loadData();
  };

  const totalDivertedKg = records.reduce((acc, r) => acc + r.weight_kg, 0);
  const activeInTransit = records.filter((r) => r.status === "in_transit" || r.status === "pending_dispatch").length;
  const certifiedCount = records.filter((r) => r.status === "certified").length;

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
        { label: "Responsible Recycling & Manifests" },
      ]}
    >
      <div className="space-y-8 text-left">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono uppercase tracking-wider text-forest-800 font-bold">
                Pathway 3: Zero-Landfill Stewardship
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900">
              Responsible Recycling &amp; Electronic Manifests
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl font-display">
              Oversee audited downstream smelting, hazmat transport custody, weight verification, and CPCB-compliant Certificates of Destruction.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsCreateModalOpen(true)}
          >
            Create Recycling Manifest
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total E-Waste Diverted"
            value={`${totalDivertedKg.toFixed(1)} kg`}
            sublabel="Audited zero-landfill smelting"
            icon={<Scale className="w-4 h-4 text-forest-700" />}
            isDemo={true}
          />
          <StatCard
            label="Consignments In Custody"
            value={activeInTransit.toString()}
            sublabel="Active electronic waybills"
            icon={<Truck className="w-4 h-4 text-amber-600" />}
            isDemo={true}
          />
          <StatCard
            label="Destruction Certificates"
            value={certifiedCount.toString()}
            sublabel="Zero-landfill metal recovery"
            icon={<FileCheck2 className="w-4 h-4 text-emerald-600" />}
            isDemo={true}
          />
          <StatCard
            label="Certified Smelter Partners"
            value={partners.length.toString()}
            sublabel="R2v3 / CPCB Authorized"
            icon={<Building2 className="w-4 h-4 text-charcoal-900" />}
            isDemo={true}
          />
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-sage-200 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("manifests")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "manifests"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Electronic Manifests ({records.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("certificates")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "certificates"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Certificates of Destruction ({certifiedCount})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("partners")}
            className={`px-4 py-2 text-sm font-display font-medium rounded-t-lg transition-colors whitespace-nowrap ${
              activeTab === "partners"
                ? "bg-white border-t border-x border-sage-200 text-forest-900 font-bold -mb-[1px] shadow-xs"
                : "text-charcoal-600 hover:text-forest-700"
            }`}
          >
            Authorized Downstream Partners ({partners.length})
          </button>
        </div>

        {/* TAB 1: ELECTRONIC MANIFESTS */}
        {activeTab === "manifests" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-display font-bold text-charcoal-900">
                  Consignment Shipping Manifests &amp; Custody Ledger
                </h2>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  End-to-end audit trail tracking scrap from ReLoop Quarantine Bays to certified smelting kilns.
                </p>
              </div>
            </div>

            <div className="divide-y divide-sage-200">
              {records.map((record) => {
                let statusVariant: "forest" | "signal" | "warning" | "neutral" = "neutral";
                if (record.status === "in_transit") statusVariant = "warning";
                if (record.status === "received_by_partner") statusVariant = "signal";
                if (record.status === "certified") statusVariant = "forest";

                let hazardVariant: "forest" | "signal" | "warning" = "forest";
                if (record.hazard_class === "Hazardous (Lithium / CRT)") hazardVariant = "signal";
                if (record.hazard_class === "Toxic Metal") hazardVariant = "warning";

                return (
                  <div key={record.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold bg-charcoal-900 text-white px-2 py-0.5 rounded">
                            {record.manifest_number}
                          </span>
                          <StatusPill variant={statusVariant} size="sm">
                            {record.status.toUpperCase()}
                          </StatusPill>
                          <span className="text-xs font-mono text-charcoal-500">
                            Carrier: {record.carrier_name} ({record.vehicle_number})
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-charcoal-900">
                          {record.material_type}
                        </h3>
                        <p className="text-xs text-charcoal-600 mt-0.5">
                          Assigned Smelter: <strong>{record.partner_name}</strong> • {record.facility_type}
                        </p>
                      </div>

                      <div className="text-right sm:text-right shrink-0">
                        <span className="font-mono text-xl font-bold text-forest-900 block">
                          {record.weight_kg.toFixed(1)} kg
                        </span>
                        <span className="text-[10px] text-charcoal-500 font-mono">
                          {record.total_units} units / packages • Tare: {record.tare_weight_kg}kg
                        </span>
                      </div>
                    </div>

                    {/* Meta & Actions Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-sage-50 text-charcoal-700 border border-sage-200">
                          Hazard Class: <strong>{record.hazard_class}</strong>
                        </span>
                        <span className="text-xs font-mono text-charcoal-400">
                          Dispatched: {record.dispatch_date}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setActiveCustodyRecord(record)}
                        >
                          Chain of Custody ({record.custody_chain.length})
                        </Button>

                        {record.status === "pending_dispatch" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleAdvanceStatus(record, "in_transit")}
                          >
                            Dispatch Vehicle
                          </Button>
                        )}

                        {record.status === "in_transit" && (
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleAdvanceStatus(record, "received_by_partner")}
                          >
                            Confirm Smelter Receipt
                          </Button>
                        )}

                        {record.status === "received_by_partner" && (
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleOpenCertModal(record)}
                          >
                            Issue Destruction Certificate
                          </Button>
                        )}

                        {record.status === "certified" && (
                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={<FileCheck2 className="w-3.5 h-3.5" />}
                            onClick={() => setViewingCertificate(record)}
                          >
                            View Certificate
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: CERTIFICATES OF DESTRUCTION */}
        {activeTab === "certificates" && (
          <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs space-y-6">
            <div>
              <h2 className="text-lg font-display font-bold text-charcoal-900">
                Issued Certificates of Complete Destruction &amp; Precious Metal Recovery
              </h2>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Official compliance affidavits certifying 100% zero-landfill pyrometallurgical refining.
              </p>
            </div>

            <div className="divide-y divide-sage-200">
              {records
                .filter((r) => r.status === "certified" && r.certificate_data)
                .map((cert) => (
                  <div key={cert.id} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold bg-forest-50 text-forest-900 px-2.5 py-0.5 rounded border border-forest-200">
                            {cert.certificate_number}
                          </span>
                          <span className="text-xs font-mono text-charcoal-500">
                            Manifest: {cert.manifest_number}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-charcoal-900">
                          {cert.material_type} ({cert.weight_kg} kg)
                        </h3>
                        <p className="text-xs text-charcoal-600 mt-0.5">
                          Refined at: <strong>{cert.partner_name}</strong>
                        </p>
                      </div>

                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Printer className="w-3.5 h-3.5" />}
                        onClick={() => setViewingCertificate(cert)}
                      >
                        Print Full Certificate
                      </Button>
                    </div>

                    {/* Metal Recovery Yield Pills */}
                    {cert.certificate_data?.metal_recovery_summary && (
                      <div className="bg-sage-50/70 rounded-lg p-3 border border-sage-200 flex flex-wrap gap-4 text-xs">
                        <div>
                          <span className="text-charcoal-500 text-[11px] block">Copper Recovered:</span>
                          <strong className="font-mono text-charcoal-900">
                            {cert.certificate_data.metal_recovery_summary.copper_kg} kg
                          </strong>
                        </div>
                        <div>
                          <span className="text-amber-800 text-[11px] font-bold block">Gold Bullion (99.9%):</span>
                          <strong className="font-mono text-charcoal-900">
                            {cert.certificate_data.metal_recovery_summary.gold_grams} g
                          </strong>
                        </div>
                        <div>
                          <span className="text-charcoal-500 text-[11px] block">Silver Recovered:</span>
                          <strong className="font-mono text-charcoal-900">
                            {cert.certificate_data.metal_recovery_summary.silver_grams} g
                          </strong>
                        </div>
                        <div>
                          <span className="text-charcoal-500 text-[11px] block">Aluminum / Steel:</span>
                          <strong className="font-mono text-charcoal-900">
                            {(cert.certificate_data.metal_recovery_summary.aluminum_kg || 0) +
                              (cert.certificate_data.metal_recovery_summary.steel_kg || 0)}{" "}
                            kg
                          </strong>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 3: CERTIFIED DOWNSTREAM PARTNERS */}
        {activeTab === "partners" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-display font-bold text-charcoal-900">
                  Authorized Downstream Smelters &amp; Refineries
                </h2>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  Pre-screened against Central Pollution Control Board (CPCB) and R2v3 environmental standards.
                </p>
              </div>

              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Plus className="w-4 h-4" />}
                onClick={() => setIsEnrollModalOpen(true)}
              >
                Enroll Partner Facility
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-forest-800 bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
                        {p.registration_number}
                      </span>
                      <StatusPill variant="forest" size="sm">
                        ACTIVE
                      </StatusPill>
                    </div>

                    <h3 className="font-display font-bold text-base text-charcoal-900">
                      {p.name}
                    </h3>
                    <p className="text-xs text-charcoal-500 font-mono">
                      {p.facility_type}
                    </p>

                    {/* Certifications */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-charcoal-400 uppercase font-bold block">
                        Audited Certifications:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {p.certifications.map((c, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono bg-sage-50 text-charcoal-800 px-1.5 py-0.5 rounded border border-sage-200"
                          >
                            ✓ {c}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Accepted Materials */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-charcoal-400 uppercase font-bold block">
                        Permitted Feedstocks:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {p.accepted_materials.map((m, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono bg-white text-charcoal-600 px-1.5 py-0.5 rounded border border-sage-200"
                          >
                            • {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-sage-100 text-xs text-charcoal-600 space-y-1">
                    <p><strong>Contact:</strong> {p.contact_person}</p>
                    <p className="font-mono text-charcoal-500">{p.phone} • {p.city}, {p.state}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* --- MODAL: CREATE RECYCLING MANIFEST --- */}
      {isCreateModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsCreateModalOpen(false)}
          title="Create Certified Electronic Recycling Manifest"
          maxWidth="lg"
        >
          <form onSubmit={handleCreateManifestSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Select Authorized Smelter / Refiner Partner
              </label>
              <select
                value={selectedPartnerId}
                onChange={(e) => setSelectedPartnerId(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-sm font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                required
              >
                {partners.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.facility_type} — {p.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                  E-Waste Material Category
                </label>
                <select
                  value={materialType}
                  onChange={(e) => setMaterialType(e.target.value)}
                  className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-sm font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                >
                  <option value="High-Grade E-Waste Shred (PCBs & Gold Pins)">
                    High-Grade E-Waste Shred (PCBs &amp; Gold Pins)
                  </option>
                  <option value="Lithium-Ion Swollen Cells & Depleted Battery Packs">
                    Lithium-Ion Swollen Cells &amp; Depleted Battery Packs
                  </option>
                  <option value="Crushed CRT Glass & Leaded Funnel Assemblies">
                    Crushed CRT Glass &amp; Leaded Funnel Assemblies
                  </option>
                  <option value="Stripped Copper Wiring & Power Harnesses">
                    Stripped Copper Wiring &amp; Power Harnesses
                  </option>
                  <option value="Flame-Retardant Chassis Plastics (ABS-FR Shred)">
                    Flame-Retardant Chassis Plastics (ABS-FR Shred)
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                  Hazard Classification
                </label>
                <select
                  value={hazardClass}
                  onChange={(e) => setHazardClass(e.target.value as any)}
                  className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-sm font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                >
                  <option value="Non-Hazardous">Non-Hazardous Metal/Plastic Shred</option>
                  <option value="Hazardous (Lithium / CRT)">Hazardous (Class 9 - Lithium/Battery)</option>
                  <option value="Toxic Metal">Toxic Heavy Metal (Leaded Glass / CRT)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Certified Net Weight (kg)"
                type="number"
                step="0.1"
                value={netWeightKg}
                onChange={(e) => setNetWeightKg(Number(e.target.value))}
                required
              />

              <Input
                label="Equivalent Scrap Units / Pieces"
                type="number"
                value={totalUnits}
                onChange={(e) => setTotalUnits(Number(e.target.value))}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Authorized Carrier"
                value={carrierName}
                onChange={(e) => setCarrierName(e.target.value)}
                required
              />

              <Input
                label="Transport Vehicle Number"
                value={vehicleNumber}
                onChange={(e) => setVehicleNumber(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Manifest Notes &amp; Consignment Packaging
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Sealed in UN-approved steel drums with tamper seal #8810."
                value={manifestNotes}
                onChange={(e) => setManifestNotes(e.target.value)}
                className="w-full p-2.5 bg-white border border-sage-300 rounded-md text-xs font-display focus:outline-none focus:ring-1 focus:ring-forest-700"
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
                isLoading={isSubmittingManifest}
              >
                Generate Shipping Manifest
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* --- MODAL: CHAIN OF CUSTODY TIMELINE --- */}
      {activeCustodyRecord && (
        <Modal
          isOpen={true}
          onClose={() => setActiveCustodyRecord(null)}
          title={`Chain of Custody: ${activeCustodyRecord.manifest_number}`}
          maxWidth="lg"
        >
          <div className="space-y-6 text-xs font-display">
            {/* Manifest Overview */}
            <div className="bg-sage-50/70 p-4 rounded-lg border border-sage-200 flex flex-wrap justify-between items-center gap-3">
              <div>
                <span className="font-bold text-charcoal-900 text-sm block">
                  {activeCustodyRecord.material_type}
                </span>
                <span className="text-charcoal-500 font-mono">
                  Partner: {activeCustodyRecord.partner_name} • Weight: {activeCustodyRecord.weight_kg} kg
                </span>
              </div>
              <div className="flex items-center gap-2">
                <StatusPill variant="forest" size="sm">
                  {activeCustodyRecord.status.toUpperCase()}
                </StatusPill>
              </div>
            </div>

            {/* Custody Timeline */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-sm text-charcoal-900">
                Audited Milestones Ledger:
              </h4>

              <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-sage-200">
                {activeCustodyRecord.custody_chain.map((m, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-forest-700 border-2 border-white ring-1 ring-sage-300" />
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-charcoal-900 text-xs">
                        {m.stage}
                      </span>
                      <span className="font-mono text-[10px] text-charcoal-400">
                        {new Date(m.timestamp).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="text-charcoal-600 text-xs">
                      <strong>Actor:</strong> {m.actor} ({m.location})
                    </p>
                    {m.notes && (
                      <p className="text-charcoal-500 text-[11px] italic bg-white p-2 rounded border border-sage-100">
                        &quot;{m.notes}&quot;
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Progression */}
            <div className="flex flex-wrap justify-between items-center gap-2 pt-4 border-t border-sage-200">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
              >
                Print Manifest
              </Button>

              <div className="flex items-center gap-2">
                {activeCustodyRecord.status === "pending_dispatch" && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAdvanceStatus(activeCustodyRecord, "in_transit")}
                  >
                    Dispatch Consignment
                  </Button>
                )}

                {activeCustodyRecord.status === "in_transit" && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleAdvanceStatus(activeCustodyRecord, "received_by_partner")}
                  >
                    Confirm Smelter Receipt
                  </Button>
                )}

                {activeCustodyRecord.status === "received_by_partner" && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      const rec = activeCustodyRecord;
                      setActiveCustodyRecord(null);
                      handleOpenCertModal(rec);
                    }}
                  >
                    Certify Destruction
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* --- MODAL: ISSUE DESTRUCTION CERTIFICATE --- */}
      {certRecord && (
        <Modal
          isOpen={true}
          onClose={() => setCertRecord(null)}
          title={`Issue Certificate of Destruction: ${certRecord.manifest_number}`}
          maxWidth="md"
        >
          <form onSubmit={handleIssueCertSubmit} className="space-y-4">
            <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs space-y-1">
              <span className="font-bold text-charcoal-900 block">{certRecord.material_type}</span>
              <p className="text-charcoal-600 font-mono">
                Smelter: {certRecord.partner_name} • Weight: {certRecord.weight_kg} kg
              </p>
            </div>

            <Input
              label="Certifying Lead Metallurgist / Officer"
              value={certOfficer}
              onChange={(e) => setCertOfficer(e.target.value)}
              required
            />

            <div className="space-y-1">
              <label className="block text-xs font-display font-medium text-charcoal-700">
                Assayed Metal Recovery Yield:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <Input
                  label="Copper (kg)"
                  type="number"
                  step="0.1"
                  value={certCopper}
                  onChange={(e) => setCertCopper(Number(e.target.value))}
                />
                <Input
                  label="Gold (grams)"
                  type="number"
                  step="0.1"
                  value={certGold}
                  onChange={(e) => setCertGold(Number(e.target.value))}
                />
                <Input
                  label="Silver (grams)"
                  type="number"
                  step="0.1"
                  value={certSilver}
                  onChange={(e) => setCertSilver(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900">
              <span className="font-bold block">Zero-Landfill Certification:</span>
              Issuing this certificate confirms under CPCB e-waste rules that all inert slag has been vitrified and 100% of the material has been diverted from landfills.
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCertRecord(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
              >
                Issue Certificate &amp; Sign
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* --- MODAL: VIEW PRINTABLE CERTIFICATE OF DESTRUCTION --- */}
      {viewingCertificate && viewingCertificate.certificate_data && (
        <Modal
          isOpen={true}
          onClose={() => setViewingCertificate(null)}
          title={`Certificate of Destruction: ${viewingCertificate.certificate_number}`}
          maxWidth="lg"
        >
          <div className="p-4 sm:p-6 bg-white border-2 border-forest-900 rounded-xl space-y-6 text-xs font-display relative overflow-hidden">
            {/* Top Seal Header */}
            <div className="text-center space-y-1 border-b-2 border-forest-800 pb-4">
              <div className="w-12 h-12 rounded-full bg-forest-50 border-2 border-forest-700 text-forest-800 flex items-center justify-center mx-auto mb-2 font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-forest-800 font-bold block">
                Central Pollution Control Board Compliance Protocol
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-charcoal-900">
                Certificate of Destruction &amp; Zero-Landfill Smelting
              </h2>
              <p className="font-mono text-xs text-charcoal-600">
                Certificate Reference: <strong>{viewingCertificate.certificate_number}</strong>
              </p>
            </div>

            {/* Consignment Specs */}
            <div className="grid grid-cols-2 gap-4 bg-sage-50/70 p-4 rounded-lg border border-sage-200 text-xs">
              <div>
                <span className="text-charcoal-500 text-[11px] block">Downstream Smelting Facility:</span>
                <strong className="text-charcoal-900 text-sm">{viewingCertificate.partner_name}</strong>
                <p className="text-charcoal-600 font-mono text-[11px]">{viewingCertificate.facility_type}</p>
              </div>

              <div>
                <span className="text-charcoal-500 text-[11px] block">Manifest Consignment Number:</span>
                <strong className="font-mono text-charcoal-900 text-sm">{viewingCertificate.manifest_number}</strong>
                <p className="text-charcoal-600 text-[11px]">Gross Weight: {viewingCertificate.weight_kg} kg Net</p>
              </div>
            </div>

            {/* Recovered Metal Yield Statement */}
            <div className="space-y-2">
              <span className="font-mono uppercase tracking-wider text-[11px] font-bold text-charcoal-700 block">
                Assayed Metal Recovery Yield:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-white rounded border border-sage-200 text-center">
                  <span className="text-charcoal-500 text-[10px] block">Copper (Electrolytic)</span>
                  <strong className="font-mono text-base text-forest-900">
                    {viewingCertificate.certificate_data.metal_recovery_summary.copper_kg} kg
                  </strong>
                </div>

                <div className="p-3 bg-white rounded border border-sage-200 text-center">
                  <span className="text-amber-800 text-[10px] font-bold block">Fine Gold (99.9%)</span>
                  <strong className="font-mono text-base text-amber-900">
                    {viewingCertificate.certificate_data.metal_recovery_summary.gold_grams} g
                  </strong>
                </div>

                <div className="p-3 bg-white rounded border border-sage-200 text-center">
                  <span className="text-charcoal-500 text-[10px] block">Refined Silver</span>
                  <strong className="font-mono text-base text-charcoal-900">
                    {viewingCertificate.certificate_data.metal_recovery_summary.silver_grams} g
                  </strong>
                </div>

                <div className="p-3 bg-white rounded border border-sage-200 text-center">
                  <span className="text-charcoal-500 text-[10px] block">Ferrous / Aluminum</span>
                  <strong className="font-mono text-base text-charcoal-900">
                    {(viewingCertificate.certificate_data.metal_recovery_summary.aluminum_kg || 0) +
                      (viewingCertificate.certificate_data.metal_recovery_summary.steel_kg || 0)}{" "}
                    kg
                  </strong>
                </div>
              </div>
            </div>

            {/* Legal Affidavit */}
            <div className="bg-sage-50/50 p-4 rounded-lg border border-sage-200 text-xs text-charcoal-700 leading-relaxed italic">
              &quot;{viewingCertificate.certificate_data.zero_landfill_statement}&quot;
            </div>

            {/* Signatures Row */}
            <div className="pt-4 border-t border-sage-200 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-xs font-mono">
              <div>
                <span className="text-charcoal-500 block">Certified Date:</span>
                <strong>{new Date(viewingCertificate.certificate_data.issued_at).toLocaleDateString("en-IN")}</strong>
              </div>

              <div className="text-right">
                <span className="text-charcoal-500 block">Lead Certifying Officer:</span>
                <strong className="text-forest-900 block font-bold">
                  {viewingCertificate.certificate_data.certifying_officer}
                </strong>
                <span className="text-[10px] text-charcoal-400">Digital Seal Verified • Zero-Landfill Verified</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
              >
                Print Certificate PDF
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* --- MODAL: ENROLL PARTNER FACILITY --- */}
      {isEnrollModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setIsEnrollModalOpen(false)}
          title="Enroll Downstream Smelting / Recycling Partner"
          maxWidth="md"
        >
          <form onSubmit={handleEnrollPartnerSubmit} className="space-y-4">
            <Input
              label="Partner Facility Name"
              placeholder="e.g. Karnataka Industrial E-Waste Smelter"
              value={newPartnerName}
              onChange={(e) => setNewPartnerName(e.target.value)}
              required
            />

            <div>
              <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                Facility Refining Type
              </label>
              <select
                value={newPartnerType}
                onChange={(e) => setNewPartnerType(e.target.value)}
                className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-sm font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
              >
                <option value="Pyrometallurgical Copper/Precious Smelter">Pyrometallurgical Copper/Precious Smelter</option>
                <option value="Hydrometallurgical Black Mass Extractor">Hydrometallurgical Black Mass Extractor</option>
                <option value="Certified Heavy Metals & CRT Glass Dismantler">Certified Heavy Metals &amp; CRT Glass Dismantler</option>
                <option value="Hazardous Lithium-Ion Cell Recycler">Hazardous Lithium-Ion Cell Recycler</option>
              </select>
            </div>

            <Input
              label="Certifications (Comma-separated)"
              value={newPartnerCerts}
              onChange={(e) => setNewPartnerCerts(e.target.value)}
              required
            />

            <Input
              label="Permitted Materials (Comma-separated)"
              value={newPartnerMaterials}
              onChange={(e) => setNewPartnerMaterials(e.target.value)}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Compliance Contact Person"
                placeholder="Dr. Rajeshwari"
                value={newPartnerContact}
                onChange={(e) => setNewPartnerContact(e.target.value)}
              />

              <Input
                label="City / Hub"
                value={newPartnerCity}
                onChange={(e) => setNewPartnerCity(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-sage-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsEnrollModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
              >
                Enroll Partner
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </DashboardShell>
  );
}

