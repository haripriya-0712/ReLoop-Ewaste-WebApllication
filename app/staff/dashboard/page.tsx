"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Camera,
  Package,
  Phone,
  Navigation,
  ExternalLink,
  Barcode,
  XCircle,
  FileText,
  Calendar,
  Layers,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  Textarea,
  StatCard,
  StatusPill,
  Modal,
  DemoBadge,
  useToast,
  FileDropzone,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import {
  getStaffPickups,
  recordDoorstepCollection,
  recordFailedPickup,
} from "@/lib/services/staff";
import { PickupWithDetails } from "@/lib/services/db";

export default function StaffDashboardPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [pickups, setPickups] = useState<PickupWithDetails[]>([]);
  const [activeTab, setActiveTab] = useState<"today" | "upcoming" | "completed">("today");

  // Doorstep Handover Modal State
  const [isHandoverModalOpen, setIsHandoverModalOpen] = useState(false);
  const [activeHandoverPickup, setActiveHandoverPickup] = useState<PickupWithDetails | null>(null);
  const [barcodes, setBarcodes] = useState<Record<string, string>>({});
  const [verifiedCount, setVerifiedCount] = useState<number>(1);
  const [collectionPhotos, setCollectionPhotos] = useState<string[]>([]);
  const [staffRemarks, setStaffRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Failed Pickup Modal State
  const [isFailedModalOpen, setIsFailedModalOpen] = useState(false);
  const [failedPickup, setFailedPickup] = useState<PickupWithDetails | null>(null);
  const [failureReason, setFailureReason] = useState("Customer unavailable / Door locked");
  const [failureNotes, setFailureNotes] = useState("");

  const loadData = async () => {
    const list = await getStaffPickups();
    setPickups(list);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  // Today's date YYYY-MM-DD
  const todayStr = new Date().toISOString().split("T")[0];

  // Separate pickups into tabs
  const todayPickups = pickups.filter(
    (p) =>
      p.scheduled_date === todayStr ||
      p.status === "pickup_scheduled" ||
      p.status === "picked_up"
  );
  const upcomingPickups = pickups.filter(
    (p) =>
      p.scheduled_date > todayStr &&
      p.status !== "picked_up" &&
      p.status !== "completed"
  );
  const completedPickups = pickups.filter(
    (p) =>
      p.status === "received_at_facility" ||
      p.status === "inspection" ||
      p.status === "processing" ||
      p.status === "completed" ||
      p.status === "pickup_failed"
  );

  const pendingHandoverCount = pickups.filter((p) => p.status === "picked_up").length;

  // Open Doorstep Handover Modal
  const openHandoverModal = (pickup: PickupWithDetails) => {
    setActiveHandoverPickup(pickup);
    setVerifiedCount(pickup.total_items);
    // Pre-populate realistic barcodes for all items
    const generated: Record<string, string> = {};
    pickup.items.forEach((item, idx) => {
      generated[item.id] = `RL-DEV-${pickup.reference_no.replace("RL-PK-", "")}-0${idx + 1}`;
    });
    setBarcodes(generated);
    setCollectionPhotos([
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
    ]);
    setStaffRemarks("Customer handed over devices in working order. Packed in ReLoop anti-static bubble sleeves.");
    setIsHandoverModalOpen(true);
  };

  const handleConfirmDoorstepCollection = async () => {
    if (!activeHandoverPickup) return;
    setIsSubmitting(true);
    try {
      await recordDoorstepCollection({
        referenceNo: activeHandoverPickup.reference_no,
        itemBarcodes: barcodes,
        verifiedItemCount: verifiedCount,
        collectionPhotos,
        staffNotes: staffRemarks,
      });

      toast.success(
        "Doorstep Handover Verified",
        `Recorded ${activeHandoverPickup.reference_no} as Picked Up. Custody transferred to Van Cargo.`
      );
      setIsHandoverModalOpen(false);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not record collection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Failed Pickup Modal
  const openFailedModal = (pickup: PickupWithDetails) => {
    setFailedPickup(pickup);
    setFailureReason("Customer unavailable / Door locked");
    setFailureNotes("");
    setIsFailedModalOpen(true);
  };

  const handleConfirmFailedPickup = async () => {
    if (!failedPickup) return;
    setIsSubmitting(true);
    try {
      await recordFailedPickup({
        referenceNo: failedPickup.reference_no,
        reason: failureReason,
        notes: failureNotes,
      });

      toast.info(
        "Failed Attempt Logged",
        `Recorded failure for ${failedPickup.reference_no}. Dispatch team notified.`
      );
      setIsFailedModalOpen(false);
      loadData();
    } catch (err) {
      toast.error("Error", "Could not log failed attempt.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const navItems = [
    { label: "Assigned Routes", href: "/staff/dashboard", icon: Truck, badge: `${todayPickups.length}` },
    { label: "Facility Handover", href: "/staff/handover", icon: Package, badge: pendingHandoverCount > 0 ? `${pendingHandoverCount}` : undefined },
    { label: "Upcoming Schedule", href: "/staff/schedule", icon: Clock },
    { label: "Completed History", href: "/staff/completed", icon: CheckCircle2 },
  ];

  return (
    <DashboardShell
      navItems={navItems}
      roleTitle="Collection Logistics Staff"
      roleBadgeVariant="forest"
      user={{
        name: user?.fullName || "Rajesh Kumar",
        email: user?.email || "staff@reloop.org",
      }}
      onSignOut={() => signOut()}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Staff Console" },
        { label: "Assigned Routes" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Electric Cargo Van: KA-01-EV-4421 (Zone East)
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Doorstep Collection Operations
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Navigate to customer doorsteps, verify hardware specifications, attach barcode custody seals, and record facility handovers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/staff/handover">
              <Button
                variant={pendingHandoverCount > 0 ? "primary" : "outline"}
                size="sm"
                leftIcon={<Package className="w-4 h-4" />}
              >
                Facility Handover ({pendingHandoverCount} in Van)
              </Button>
            </Link>
          </div>
        </div>

        {/* StatCards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Today's Route Runs"
            value={todayPickups.length}
            sublabel="Doorstep stops assigned"
            icon={<Truck className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Units in Van Cargo"
            value={`${pendingHandoverCount} Units`}
            sublabel="Ready for Hub Bay transfer"
            icon={<Package className="w-4 h-4 text-forest-700" />}
          />
          <StatCard
            label="Upcoming Stops"
            value={upcomingPickups.length}
            sublabel="Scheduled future dates"
            icon={<Clock className="w-4 h-4 text-signal" />}
          />
          <StatCard
            label="Route Efficiency Score"
            value="98.4%"
            sublabel="Zero missed custody windows"
            icon={<CheckCircle2 className="w-4 h-4 text-forest-700" />}
          />
        </div>

        {/* Navigation Tabs Bar */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveTab("today")}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeTab === "today"
                  ? "bg-forest-700 text-white shadow-xs"
                  : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              <span>Today&apos;s Active Route</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-white/20 text-white">
                {todayPickups.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("upcoming")}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeTab === "upcoming"
                  ? "bg-forest-700 text-white shadow-xs"
                  : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              <span>Upcoming Schedule</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-sage-200 text-charcoal-800">
                {upcomingPickups.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("completed")}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeTab === "completed"
                  ? "bg-forest-700 text-white shadow-xs"
                  : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              <span>Completed / Handed Over</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-sage-200 text-charcoal-800">
                {completedPickups.length}
              </span>
            </button>
          </div>

          <div className="text-xs text-charcoal-500 font-mono">
            Route Zone: <strong>Indiranagar · Koramangala · HSR</strong>
          </div>
        </div>

        {/* Assigned Pickups Cards List */}
        <div className="space-y-4">
          {(activeTab === "today" ? todayPickups : activeTab === "upcoming" ? upcomingPickups : completedPickups).length > 0 ? (
            (activeTab === "today" ? todayPickups : activeTab === "upcoming" ? upcomingPickups : completedPickups).map((p) => {
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${p.address.street_address}, ${p.address.city}, Karnataka ${p.address.postal_code}`
              )}`;

              return (
                <div
                  key={p.id}
                  className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs hover:border-sage-300 transition-all space-y-4 text-xs"
                >
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-sage-100">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-base font-bold text-forest-800">
                        {p.reference_no}
                      </span>
                      <StatusPill
                        variant={
                          p.status === "completed" || p.status === "received_at_facility"
                            ? "success"
                            : p.status === "picked_up"
                            ? "forest"
                            : p.status === "pickup_failed"
                            ? "error"
                            : "warning"
                        }
                        size="sm"
                      >
                        {p.status}
                      </StatusPill>
                      <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-charcoal-800 border border-sage-200">
                        {p.submission_type === "sell" ? "Valuation / Sell" : "Zero-Landfill Donation"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] text-charcoal-600">
                      <Calendar className="w-3.5 h-3.5 text-forest-700" />
                      <span>{p.scheduled_date}</span>
                      <span className="text-charcoal-400">·</span>
                      <Clock className="w-3.5 h-3.5 text-forest-700" />
                      <span>{p.scheduled_time_slot.split(" ")[0]}</span>
                    </div>
                  </div>

                  {/* Customer Contact & Google Maps Navigation */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Customer */}
                    <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 space-y-1">
                      <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Customer Contact</span>
                      <span className="font-bold text-charcoal-900 text-sm block">{p.customer_name}</span>
                      <a
                        href={`tel:${p.contact_phone}`}
                        className="text-forest-700 hover:underline flex items-center gap-1.5 font-mono text-xs font-semibold pt-0.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>+91 {p.contact_phone} (Call Customer)</span>
                      </a>
                    </div>

                    {/* Address with Google Maps link */}
                    <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 space-y-1">
                      <span className="text-[10px] font-mono text-charcoal-400 uppercase block">Doorstep Address</span>
                      <span className="text-charcoal-800 font-medium block truncate">
                        {p.address.street_address}
                        {p.address.apartment_suite && `, ${p.address.apartment_suite}`}
                      </span>
                      <span className="text-charcoal-500 text-[11px] block">
                        {p.address.city} - {p.address.postal_code}
                        {p.address.landmark && ` (Near ${p.address.landmark})`}
                      </span>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-forest-700 hover:underline flex items-center gap-1.5 font-semibold text-xs pt-0.5"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Navigate via Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Hardware Items Manifest Preview */}
                    <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 space-y-1">
                      <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                        Intake Hardware ({p.items.length} units declared)
                      </span>
                      <div className="space-y-1">
                        {p.items.map((it, idx) => (
                          <div key={it.id || idx} className="text-charcoal-800 text-[11px]">
                            <strong className="font-semibold text-charcoal-900">{it.brand} {it.model_name}</strong>
                            <span className="text-charcoal-500 block truncate">{it.condition_description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-sage-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-[11px] text-charcoal-500">
                      {p.status === "picked_up" ? (
                        <span className="text-forest-800 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest-700" />
                          Collected & sealed. Ready for Central Hub transfer.
                        </span>
                      ) : p.status === "pickup_failed" ? (
                        <span className="text-status-error-text font-medium flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Attempt failed: {p.failure_reason}
                        </span>
                      ) : (
                        <span>Doorstep anti-static bubble packaging ready.</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {p.status === "pickup_scheduled" && (
                        <>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => openHandoverModal(p)}
                            leftIcon={<Barcode className="w-3.5 h-3.5" />}
                          >
                            Begin Doorstep Handover
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-status-error-text hover:bg-status-error-bg"
                            onClick={() => openFailedModal(p)}
                            leftIcon={<XCircle className="w-3.5 h-3.5" />}
                          >
                            Report Issue / Failed
                          </Button>
                        </>
                      )}

                      {p.status === "picked_up" && (
                        <Link href="/staff/handover">
                          <Button size="sm" variant="outline" leftIcon={<Package className="w-3.5 h-3.5" />}>
                            Proceed to Hub Handover
                          </Button>
                        </Link>
                      )}

                      <Link href={`/track?ref=${p.reference_no}`}>
                        <Button size="sm" variant="ghost" className="text-forest-700">
                          Timeline
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 text-center text-xs text-charcoal-500 bg-white border border-sage-200 rounded-xl p-8">
              No pickups found under this category.
            </div>
          )}
        </div>

        {/* Modal: Doorstep Handover & Barcode Verification */}
        {activeHandoverPickup && (
          <Modal
            isOpen={isHandoverModalOpen}
            onClose={() => setIsHandoverModalOpen(false)}
            title="Doorstep Custody Handover"
            description={`Verify hardware items and attach custody barcodes for ${activeHandoverPickup.reference_no}`}
            maxWidth="lg"
          >
            <div className="space-y-5 pt-2 text-xs">
              {/* Customer Banner */}
              <div className="bg-sage-50 p-3.5 rounded-lg border border-sage-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-charcoal-900 block text-sm">
                    {activeHandoverPickup.customer_name}
                  </span>
                  <span className="text-charcoal-600 block text-[11px]">
                    {activeHandoverPickup.address.street_address}, {activeHandoverPickup.address.city}
                  </span>
                </div>
                <span className="font-mono text-xs bg-white px-2.5 py-1 rounded border border-sage-200 font-bold text-forest-800">
                  {activeHandoverPickup.total_items} declared item(s)
                </span>
              </div>

              {/* Items Barcode List */}
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-500 font-bold block">
                  Assign Custody Barcode Seals (Scan or verify labels)
                </span>

                {activeHandoverPickup.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-sage-200 bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-charcoal-900 text-xs">
                        Item #{idx + 1}: {item.brand} {item.model_name}
                      </span>
                      <span className="font-mono text-[10px] bg-sage-100 px-2 py-0.5 rounded text-charcoal-700">
                        {item.category_name}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <Input
                        label="Barcode Sticker Tag Number *"
                        value={barcodes[item.id] || ""}
                        onChange={(e) =>
                          setBarcodes({ ...barcodes, [item.id]: e.target.value })
                        }
                        className="font-mono text-xs"
                      />
                      <div className="flex items-center gap-2 pt-5">
                        <span className="text-[11px] text-charcoal-500">
                          {item.powers_on ? "✓ Powers on tested" : "✗ Zero power verified"}
                        </span>
                        <span className="text-[11px] text-charcoal-500">
                          · {item.has_charger ? "Charger enclosed" : "No adapter"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Count and Observations */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  type="number"
                  label="Actual Verified Count *"
                  min={1}
                  value={verifiedCount}
                  onChange={(e) => setVerifiedCount(parseInt(e.target.value) || 1)}
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Doorstep Staff Remarks *"
                    placeholder="e.g. Received in bubble sleeve, screen intact..."
                    value={staffRemarks}
                    onChange={(e) => setStaffRemarks(e.target.value)}
                  />
                </div>
              </div>

              {/* Dropzone for Doorstep Collection Photos */}
              <div>
                <FileDropzone
                  label="Upload Doorstep Packaging Proof Photos"
                  helperText="Upload photo of sealed transit bag / van cargo crate with visible barcode stickers."
                  maxFiles={2}
                  files={collectionPhotos.map((url, idx) => ({
                    id: `p-${idx}`,
                    previewUrl: url,
                    name: `doorstep-proof-${idx + 1}.jpg`,
                  }))}
                  onChange={(fItems) => setCollectionPhotos(fItems.map((f) => f.previewUrl))}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsHandoverModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleConfirmDoorstepCollection}
                  isLoading={isSubmitting}
                  leftIcon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Confirm Doorstep Pickup & Transfer to Van
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal: Report Issue / Failed Pickup */}
        {failedPickup && (
          <Modal
            isOpen={isFailedModalOpen}
            onClose={() => setIsFailedModalOpen(false)}
            title="Record Failed Pickup Attempt"
            description={`Log reasons for non-collection of ${failedPickup.reference_no}`}
            maxWidth="md"
          >
            <div className="space-y-4 pt-2 text-xs">
              <Select
                label="Primary Reason for Failure *"
                options={[
                  { value: "Customer unavailable / Door locked", label: "Customer unavailable / Door locked" },
                  { value: "Incorrect address / Location untraceable", label: "Incorrect address / Location untraceable" },
                  { value: "Prohibited hazardous material (leaking batteries, broken CRT glass)", label: "Prohibited hazardous material (leaking/broken)" },
                  { value: "Hardware mismatch / Customer declined handover", label: "Hardware mismatch / Customer declined handover" },
                  { value: "Customer requested rescheduled date", label: "Customer requested rescheduled date" },
                ]}
                value={failureReason}
                onChange={(e) => setFailureReason(e.target.value)}
              />

              <Textarea
                label="Logistics Agent Remarks *"
                placeholder="Provide specific notes regarding why the pickup could not be executed..."
                value={failureNotes}
                onChange={(e) => setFailureNotes(e.target.value)}
                rows={3}
                helperText="This note will be transmitted to central operations and visible on the customer audit trail."
              />

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFailedModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleConfirmFailedPickup}
                  isLoading={isSubmitting}
                  leftIcon={<XCircle className="w-4 h-4" />}
                >
                  Log Failed Attempt
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardShell>
  );
}
