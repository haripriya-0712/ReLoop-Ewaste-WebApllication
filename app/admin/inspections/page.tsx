"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  PackageCheck,
  Cpu,
  Layers,
  Recycle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Camera,
  DollarSign,
  Search,
  Filter,
  Eye,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
  StatCard,
  StatusPill,
  Modal,
  FileDropzone,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getInspectionQueue,
  getInspectionMetrics,
  submitDeviceInspection,
  InspectionQueueItem,
  SubmitInspectionPayload,
} from "@/lib/services/inspections";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { ProcessingOutcome } from "@/types/database";

export default function AdminInspectionsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [queue, setQueue] = useState<InspectionQueueItem[]>([]);
  const [metrics, setMetrics] = useState({
    total: 4,
    pending: 2,
    inspected: 2,
    refurb: 1,
    parts: 1,
    recycling: 0,
  });
  const [activeTab, setActiveTab] = useState<"pending" | "completed">("pending");
  const [searchQuery, setSearchQuery] = useState("");

  // Inspection Bench Modal State
  const [selectedItem, setSelectedItem] = useState<InspectionQueueItem | null>(null);
  const [physicalCondition, setPhysicalCondition] = useState("");
  const [powerStatus, setPowerStatus] = useState("Boots normally to OS / BIOS");
  const [screenCondition, setScreenCondition] = useState("Display intact, uniform backlighting");
  const [batteryCondition, setBatteryCondition] = useState("Tested >80% health capacity");
  const [batteryHealthPercent, setBatteryHealthPercent] = useState<number>(85);
  const [componentCondition, setComponentCondition] = useState("Motherboard thermals normal, memory test passed");
  const [missingComponents, setMissingComponents] = useState<string[]>([]);
  const [inspectionPhotos, setInspectionPhotos] = useState<string[]>([]);
  const [inspectorNotes, setInspectorNotes] = useState("");
  const [outcome, setOutcome] = useState<ProcessingOutcome>("refurbishment");
  const [outcomeReason, setOutcomeReason] = useState("");
  const [recommendedOffer, setRecommendedOffer] = useState<number>(18000);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    const [qList, m] = await Promise.all([getInspectionQueue(), getInspectionMetrics()]);
    setQueue(qList);
    setMetrics(m);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const openInspectionModal = (item: InspectionQueueItem) => {
    setSelectedItem(item);
    if (item.inspection) {
      // Pre-fill existing inspection
      setPhysicalCondition(item.inspection.physical_condition);
      setPowerStatus(item.inspection.power_status);
      setScreenCondition(item.inspection.screen_condition);
      setBatteryCondition(item.inspection.battery_condition);
      setBatteryHealthPercent(item.inspection.battery_health_percent || 85);
      setComponentCondition(item.inspection.component_condition);
      setMissingComponents(item.inspection.missing_components || []);
      setInspectionPhotos(item.inspection.inspection_photos || []);
      setInspectorNotes(item.inspection.inspector_notes);
      setOutcome(item.inspection.outcome);
      setOutcomeReason(item.inspection.outcome_reason);
      setRecommendedOffer(item.inspection.recommended_offer || 0);
    } else {
      // Initialize defaults based on declared condition
      setPhysicalCondition("Casing clean, minor edge wear, hinges tight and aligned.");
      setPowerStatus(item.powers_on ? "Boots cleanly under DC & AC test power" : "Zero power draw; logic board PMIC check required");
      setScreenCondition("IPS display uniform; zero dead pixels detected.");
      setBatteryCondition("Diagnostic bench capacity verified.");
      setBatteryHealthPercent(85);
      setComponentCondition("Thermals stable; USB-C and I/O ports responsive.");
      setMissingComponents(item.has_charger ? [] : ["Original Power Adapter"]);
      setInspectionPhotos([
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
      ]);
      setInspectorNotes(`Hardware bench test completed. Verified declared specs: ${item.brand} ${item.model_name}.`);
      setOutcome(item.powers_on ? "refurbishment" : "bulk_parts_recovery");
      setOutcomeReason(item.powers_on ? "Economically viable for Grade A retail refurbishing." : "Valuable logic board components for wholesale parts recovery.");
      setRecommendedOffer(item.submission_type === "sell" ? 18500 : 0);
    }
  };

  const handleSaveInspection = async () => {
    if (!selectedItem) return;
    setIsSubmitting(true);
    try {
      await submitDeviceInspection({
        itemId: selectedItem.item_id,
        pickupReference: selectedItem.pickup_reference,
        physicalCondition,
        powerStatus,
        screenCondition,
        batteryCondition,
        batteryHealthPercent,
        componentCondition,
        missingComponents,
        inspectionPhotos,
        inspectorNotes,
        outcome,
        outcomeReason,
        recommendedOffer: selectedItem.submission_type === "sell" ? recommendedOffer : undefined,
        inspectorName: user?.fullName || "Kavita Sen (Lead Diagnostics)",
      });

      toast.success(
        "Diagnostic Inspection Recorded",
        `${selectedItem.brand} ${selectedItem.model_name} routed to ${outcome.toUpperCase()}.`
      );
      setSelectedItem(null);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not submit inspection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMissingComponent = (comp: string) => {
    if (missingComponents.includes(comp)) {
      setMissingComponents(missingComponents.filter((c) => c !== comp));
    } else {
      setMissingComponents([...missingComponents, comp]);
    }
  };

  const filteredQueue = queue.filter((item) => {
    const matchesTab =
      activeTab === "pending"
        ? item.status === "pending_inspection"
        : item.status === "inspected";

    const matchesSearch =
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.model_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.pickup_reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.customer_name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const navItems = getAdminNavItems(2, metrics.pending);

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
        { label: "Inspections & Routing" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Hardware Diagnostic Test Bench (Section 7.2)
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Inspection & Outcome Routing
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Conduct per-device physical bench testing, screen analysis, battery diagnostics, and route into the Three Pathways.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {metrics.pending} Devices Awaiting Bench
            </span>
          </div>
        </div>

        {/* Three Pathways Routing KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Awaiting Diagnostic Bench"
            value={metrics.pending}
            sublabel="In Hub intake bays"
            icon={<Clock className="w-4 h-4 text-signal" />}
          />
          <StatCard
            label="Routed: Refurbishment"
            value={metrics.refurb}
            sublabel="Creates Refurb Job (Phase 8)"
            icon={<Cpu className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Routed: Bulk Parts"
            value={metrics.parts}
            sublabel="Eligible for Wholesale Lots"
            icon={<Layers className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Routed: Certified Recycling"
            value={metrics.recycling}
            sublabel="Zero-landfill smelting records"
            icon={<Recycle className="w-4 h-4 text-forest-700" />}
          />
        </div>

        {/* Search & Tabs */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search by device brand, model, reference, or customer..."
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
                <span>Awaiting Diagnostics</span>
                {metrics.pending > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-signal text-charcoal-900">
                    {metrics.pending}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("completed")}
                className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeTab === "completed"
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                <span>Completed Bench Records ({metrics.inspected})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Queue Items Table */}
        <div className="bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage-50/80 border-b border-sage-200 text-charcoal-500 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Device</th>
                  <th className="py-3.5 px-4 font-semibold">Pickup Ref / Contributor</th>
                  <th className="py-3.5 px-4 font-semibold">Category</th>
                  <th className="py-3.5 px-4 font-semibold">Declared Power</th>
                  <th className="py-3.5 px-4 font-semibold">Pathway</th>
                  <th className="py-3.5 px-4 font-semibold">Diagnostic Outcome</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {filteredQueue.length > 0 ? (
                  filteredQueue.map((item) => (
                    <tr key={item.id} className="hover:bg-sage-50/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-charcoal-900 block text-xs">
                          {item.brand} {item.model_name}
                        </span>
                        <span className="text-[11px] text-charcoal-500 font-mono">
                          {item.serial_number ? `S/N: ${item.serial_number}` : "No S/N tag"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-forest-800 font-semibold block">
                          {item.pickup_reference}
                        </span>
                        <span className="text-[11px] text-charcoal-500">
                          {item.customer_name}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-charcoal-700">
                        {item.category_name}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            item.powers_on
                              ? "bg-forest-50 text-forest-800 border border-forest-200"
                              : "bg-charcoal-100 text-charcoal-600 border border-charcoal-200"
                          }`}
                        >
                          {item.powers_on ? "Powers On" : "Zero Power"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-charcoal-800 border border-sage-200">
                          {item.submission_type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {item.inspection ? (
                          <div className="flex items-center gap-1.5">
                            {item.inspection.outcome === "refurbishment" && (
                              <span className="flex items-center gap-1 font-bold text-forest-700 font-mono text-[11px]">
                                <Cpu className="w-3.5 h-3.5" /> Refurbishment
                              </span>
                            )}
                            {item.inspection.outcome === "bulk_parts_recovery" && (
                              <span className="flex items-center gap-1 font-bold text-signal font-mono text-[11px]">
                                <Layers className="w-3.5 h-3.5" /> Parts Recovery
                              </span>
                            )}
                            {item.inspection.outcome === "recycling" && (
                              <span className="flex items-center gap-1 font-bold text-charcoal-600 font-mono text-[11px]">
                                <Recycle className="w-3.5 h-3.5" /> Smelt / Recycle
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-signal font-semibold font-mono text-[11px]">
                            Awaiting Bench
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Button
                          size="sm"
                          variant={item.status === "pending_inspection" ? "primary" : "outline"}
                          onClick={() => openInspectionModal(item)}
                          className="text-xs"
                          leftIcon={<PackageCheck className="w-3.5 h-3.5" />}
                        >
                          {item.status === "pending_inspection" ? "Conduct Bench Test" : "View / Edit"}
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs text-charcoal-500">
                      No devices found in this queue.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Full Diagnostic Test Bench per Section 7.2 */}
        {selectedItem && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedItem(null)}
            title="Diagnostic Bench Inspection & Outcome Routing"
            description={`Certified hardware evaluation for ${selectedItem.brand} ${selectedItem.model_name} (${selectedItem.pickup_reference})`}
            maxWidth="xl"
          >
            <div className="space-y-6 pt-2 text-xs max-h-[75vh] overflow-y-auto pr-1">
              {/* Contributor & Intake Details Strip */}
              <div className="bg-sage-50 p-4 rounded-xl border border-sage-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Contributor & Ref</span>
                  <strong className="text-charcoal-900 block">{selectedItem.customer_name}</strong>
                  <span className="font-mono text-forest-800 text-[11px]">{selectedItem.pickup_reference}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Declared State</span>
                  <span className="text-charcoal-800 block truncate">{selectedItem.declared_condition}</span>
                  <span className="text-charcoal-500 text-[11px]">
                    Age: ~{selectedItem.declared_age || 3} yrs · {selectedItem.has_charger ? "Charger enclosed" : "No adapter"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Submission Pathway</span>
                  <span className="font-mono text-xs font-bold text-forest-800 uppercase block mt-0.5">
                    {selectedItem.submission_type === "sell" ? "Valuation / Sell" : "Free Zero-Landfill Donation"}
                  </span>
                </div>
              </div>

              {/* Hardware Diagnostic Form Fields (Section 7.2) */}
              <div className="space-y-4 bg-white p-5 rounded-xl border border-sage-200">
                <h4 className="font-display font-bold text-sm text-charcoal-900 flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-forest-700" />
                  Hardware Diagnostic Bench Checklist
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Physical Casing & Hinge Condition *"
                    value={physicalCondition}
                    onChange={(e) => setPhysicalCondition(e.target.value)}
                    placeholder="e.g. Minor scratches, hinge tight, no liquid intrusion markers"
                  />

                  <Input
                    label="Power Draw & PMIC Diagnostic *"
                    value={powerStatus}
                    onChange={(e) => setPowerStatus(e.target.value)}
                    placeholder="e.g. Boots to OS under battery & AC power delivery"
                  />

                  <Input
                    label="Display / Digitizer Condition *"
                    value={screenCondition}
                    onChange={(e) => setScreenCondition(e.target.value)}
                    placeholder="e.g. Flawless IPS panel, no dead pixels, coating clean"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      label="Battery Status *"
                      value={batteryCondition}
                      onChange={(e) => setBatteryCondition(e.target.value)}
                    />
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      label="Health Capacity (%)"
                      value={batteryHealthPercent}
                      onChange={(e) => setBatteryHealthPercent(parseInt(e.target.value) || 0)}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Input
                      label="Component Viability (Motherboard, RAM, GPU, Ports) *"
                      value={componentCondition}
                      onChange={(e) => setComponentCondition(e.target.value)}
                    />
                  </div>
                </div>

                {/* Missing Components Checklist */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-charcoal-700 block mb-2">
                    Missing or Withheld Components:
                  </span>
                  <div className="flex flex-wrap gap-4 text-xs">
                    {["Original Power Adapter", "Internal Storage Drive / SSD", "RAM Module", "Bottom Chassis Screws"].map((comp) => (
                      <label key={comp} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={missingComponents.includes(comp)}
                          onChange={() => toggleMissingComponent(comp)}
                          className="rounded text-forest-700 focus:ring-forest-500"
                        />
                        <span className="text-charcoal-700">{comp}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Dropzone for Test Bench Photos */}
                <div className="pt-2">
                  <FileDropzone
                    label="Bench Diagnostic Proof Photos"
                    helperText="Upload photos of active test screen, serial plate, and multimeter/bench readings."
                    maxFiles={3}
                    files={inspectionPhotos.map((url, idx) => ({
                      id: `photo-${idx}`,
                      previewUrl: url,
                      name: `bench-test-${idx + 1}.jpg`,
                    }))}
                    onChange={(items) => setInspectionPhotos(items.map((i) => i.previewUrl))}
                  />
                </div>
              </div>

              {/* Three Pathways Outcome Routing Selector */}
              <div className="space-y-3 bg-white p-5 rounded-xl border border-sage-200">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-sm text-charcoal-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-signal" />
                    Three Pathways Processing Outcome
                  </h4>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase">
                    Mandatory Routing Trigger
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Option 1: Refurbishment */}
                  <div
                    onClick={() => setOutcome("refurbishment")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all space-y-1.5 ${
                      outcome === "refurbishment"
                        ? "border-forest-700 bg-forest-50/50 shadow-xs"
                        : "border-sage-200 hover:border-sage-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Cpu className="w-5 h-5 text-forest-700" />
                      <div className={`w-3.5 h-3.5 rounded-full border-2 ${outcome === "refurbishment" ? "border-forest-700 bg-forest-700" : "border-sage-300"}`} />
                    </div>
                    <span className="font-display font-bold text-charcoal-900 block text-xs">
                      1. Refurbishment
                    </span>
                    <p className="text-[11px] text-charcoal-600 leading-relaxed">
                      Creates Refurbishment Job (Section 7.3). Technicians repair & QA publish to Store.
                    </p>
                  </div>

                  {/* Option 2: Bulk Parts Recovery */}
                  <div
                    onClick={() => setOutcome("bulk_parts_recovery")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all space-y-1.5 ${
                      outcome === "bulk_parts_recovery"
                        ? "border-signal bg-signal/10 shadow-xs"
                        : "border-sage-200 hover:border-sage-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Layers className="w-5 h-5 text-forest-800" />
                      <div className={`w-3.5 h-3.5 rounded-full border-2 ${outcome === "bulk_parts_recovery" ? "border-forest-800 bg-forest-800" : "border-sage-300"}`} />
                    </div>
                    <span className="font-display font-bold text-charcoal-900 block text-xs">
                      2. Bulk Parts Recovery
                    </span>
                    <p className="text-[11px] text-charcoal-600 leading-relaxed">
                      Eligible for wholesale lots (Section 7.4). Working boards & screens sold to repair shops.
                    </p>
                  </div>

                  {/* Option 3: Certified Recycling */}
                  <div
                    onClick={() => setOutcome("recycling")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all space-y-1.5 ${
                      outcome === "recycling"
                        ? "border-forest-700 bg-forest-50/50 shadow-xs"
                        : "border-sage-200 hover:border-sage-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Recycle className="w-5 h-5 text-forest-700" />
                      <div className={`w-3.5 h-3.5 rounded-full border-2 ${outcome === "recycling" ? "border-forest-700 bg-forest-700" : "border-sage-300"}`} />
                    </div>
                    <span className="font-display font-bold text-charcoal-900 block text-xs">
                      3. Certified Recycling
                    </span>
                    <p className="text-[11px] text-charcoal-600 leading-relaxed">
                      Creates Recycling Record (Section 7.5). Safe smelting & toxic component neutralisation.
                    </p>
                  </div>
                </div>

                <Input
                  label="Outcome Justification Reason *"
                  value={outcomeReason}
                  onChange={(e) => setOutcomeReason(e.target.value)}
                  placeholder="e.g. Silicon and Retina display in pristine condition; battery health normal."
                />
              </div>

              {/* Valuation / Price Offer (Only for Sell pathway) */}
              {selectedItem.submission_type === "sell" && (
                <div className="bg-forest-50/80 p-5 rounded-xl border border-forest-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-forest-900 flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-forest-700" />
                      Binding Post-Inspection Valuation Offer
                    </span>
                    <span className="text-[10px] font-mono uppercase bg-white px-2 py-0.5 rounded border border-forest-200 font-bold text-forest-800">
                      Transmitted to Customer
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-600">
                    Calculated strictly after physical bench examination. The customer will review this offer on their custody tracking timeline and may accept for IMPS payout or decline for free device return.
                  </p>

                  <Input
                    type="number"
                    label="Recommended Offer (₹ INR) *"
                    value={recommendedOffer}
                    onChange={(e) => setRecommendedOffer(parseInt(e.target.value) || 0)}
                    className="font-mono text-base font-bold text-forest-900"
                  />
                </div>
              )}

              {/* Inspector Final Observations */}
              <Textarea
                label="Lead Diagnostics Benchmark Notes *"
                value={inspectorNotes}
                onChange={(e) => setInspectorNotes(e.target.value)}
                rows={3}
                helperText="Logged with technician signature and made visible on diagnostic reports."
              />

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedItem(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleSaveInspection}
                  isLoading={isSubmitting}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Save & Route to {outcome === "refurbishment" ? "Refurbishment Job" : outcome === "bulk_parts_recovery" ? "Bulk Lots" : "Recycling Partner"}
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardShell>
  );
}

