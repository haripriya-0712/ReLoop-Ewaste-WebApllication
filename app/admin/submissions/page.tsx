"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  Search,
  Filter,
  Truck,
  UserCheck,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Eye,
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Input,
  Select,
  StatusPill,
  Modal,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getAllPickups, PickupWithDetails } from "@/lib/services/db";
import {
  getStaffMembers,
  assignPickup,
  advancePickupStatus,
  StaffMember,
} from "@/lib/services/admin";
import { getAdminNavItems } from "@/components/features/admin/adminNav";
import { PickupStatus } from "@/types/database";

const STATUS_OPTIONS: { value: PickupStatus; label: string }[] = [
  { value: "pickup_requested", label: "1. Request Received (Unassigned)" },
  { value: "collection_assigned", label: "2. Collection Staff Assigned" },
  { value: "pickup_scheduled", label: "3. Doorstep Arrival Scheduled" },
  { value: "picked_up", label: "4. Collected from Doorstep" },
  { value: "received_at_facility", label: "5. Received at Central Hub" },
  { value: "inspection", label: "6. Hardware Diagnostic Inspection" },
  { value: "processing", label: "7. Outcome Routing & Processing" },
  { value: "completed", label: "8. Payout Dispatched & Completed" },
  { value: "pickup_failed", label: "Failed: Pickup Attempt Failed" },
  { value: "cancelled", label: "Cancelled: Customer Cancelled" },
];

export default function AdminSubmissionsPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [pickups, setPickups] = useState<PickupWithDetails[]>([]);
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Assignment Modal State
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [pickupToAssign, setPickupToAssign] = useState<PickupWithDetails | null>(null);
  const [selectedStaffId, setSelectedStaffId] = useState("");
  const [assignDate, setAssignDate] = useState("");
  const [assignSlot, setAssignSlot] = useState("");

  // Status Progression Modal State
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [pickupToUpdate, setPickupToUpdate] = useState<PickupWithDetails | null>(null);
  const [targetStatus, setTargetStatus] = useState<PickupStatus>("collection_assigned");
  const [statusNotes, setStatusNotes] = useState("");

  // Device Manifest Drawer/Modal State
  const [selectedManifestPickup, setSelectedManifestPickup] = useState<PickupWithDetails | null>(null);

  const loadData = async () => {
    const [allP, allS] = await Promise.all([getAllPickups(), getStaffMembers()]);
    setPickups(allP);
    setStaffList(allS);
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  // Filter pickups
  const filteredPickups = pickups.filter((p) => {
    const matchesSearch =
      p.reference_no.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.city.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === "unassigned") return p.status === "pickup_requested";
    if (selectedFilter === "assigned")
      return p.status === "collection_assigned" || p.status === "pickup_scheduled";
    if (selectedFilter === "in_transit")
      return p.status === "picked_up" || p.status === "received_at_facility";
    if (selectedFilter === "inspection")
      return p.status === "inspection" || p.status === "processing";
    if (selectedFilter === "completed") return p.status === "completed";

    return true;
  });

  const openAssignModal = (p: PickupWithDetails) => {
    setPickupToAssign(p);
    setSelectedStaffId(staffList[0]?.id || "");
    setAssignDate(p.scheduled_date);
    setAssignSlot(p.scheduled_time_slot);
    setIsAssignModalOpen(true);
  };

  const handleConfirmAssignment = async () => {
    if (!pickupToAssign || !selectedStaffId) return;
    const staff = staffList.find((s) => s.id === selectedStaffId);
    if (!staff) return;

    await assignPickup(
      pickupToAssign.reference_no,
      staff.id,
      staff.name,
      assignDate,
      assignSlot
    );

    toast.success(
      "Staff Assigned",
      `Pickup ${pickupToAssign.reference_no} assigned to ${staff.name} (${staff.zone}).`
    );

    setIsAssignModalOpen(false);
    loadData();
  };

  const openStatusModal = (p: PickupWithDetails) => {
    setPickupToUpdate(p);
    setTargetStatus(p.status);
    setStatusNotes("");
    setIsStatusModalOpen(true);
  };

  const handleConfirmStatusProgression = async () => {
    if (!pickupToUpdate) return;

    await advancePickupStatus(
      pickupToUpdate.reference_no,
      targetStatus,
      statusNotes || `Operational status progressed to ${targetStatus} by Administrator.`,
      user?.fullName || "Dr. Vikram Seth (Admin)"
    );

    toast.success(
      "Status Updated",
      `${pickupToUpdate.reference_no} transitioned to ${targetStatus}.`
    );

    setIsStatusModalOpen(false);
    loadData();
  };

  const navItems = getAdminNavItems(2, pickups.filter((p) => p.status === "pickup_requested").length);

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
        { label: "Submissions & Pickups" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
                Doorstep Custody Dispatch
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Customer Submissions & Pickups
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Dispatch collection vans, manage custody status transitions, inspect manifests, and audit doorstep handovers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {pickups.length} Total Submissions
            </span>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white border border-sage-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Input
                placeholder="Search by reference, customer, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {[
                { id: "all", label: "All" },
                { id: "unassigned", label: "Unassigned" },
                { id: "assigned", label: "Scheduled" },
                { id: "in_transit", label: "In Transit" },
                { id: "inspection", label: "In Diagnostics" },
                { id: "completed", label: "Completed" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    selectedFilter === tab.id
                      ? "bg-forest-700 text-white shadow-xs"
                      : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submissions Data Table */}
        <div className="bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-sage-50/80 border-b border-sage-200 text-charcoal-500 font-mono uppercase text-[10px]">
                <tr>
                  <th className="py-3.5 px-4 font-semibold">Reference</th>
                  <th className="py-3.5 px-4 font-semibold">Customer & Location</th>
                  <th className="py-3.5 px-4 font-semibold">Items</th>
                  <th className="py-3.5 px-4 font-semibold">Scheduled Slot</th>
                  <th className="py-3.5 px-4 font-semibold">Pathway</th>
                  <th className="py-3.5 px-4 font-semibold">Assigned Staff</th>
                  <th className="py-3.5 px-4 font-semibold">Current Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage-100">
                {filteredPickups.length > 0 ? (
                  filteredPickups.map((pickup) => (
                    <tr key={pickup.id} className="hover:bg-sage-50/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-forest-800">
                        {pickup.reference_no}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-charcoal-900 block">
                          {pickup.customer_name}
                        </span>
                        <span className="text-[11px] text-charcoal-500 block">
                          {pickup.address.city}, {pickup.address.postal_code}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono">
                        <button
                          onClick={() => setSelectedManifestPickup(pickup)}
                          className="text-forest-700 hover:underline flex items-center gap-1 font-semibold"
                        >
                          {pickup.total_items} {pickup.total_items === 1 ? "unit" : "units"}
                          <Eye className="w-3 h-3" />
                        </button>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-700">
                        <span>{pickup.scheduled_date}</span>
                        <span className="block text-charcoal-400 text-[10px]">
                          {pickup.scheduled_time_slot.split(" ")[0]}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-sage-100 text-forest-900 border border-sage-200">
                          {pickup.submission_type}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {pickup.assigned_staff_name ? (
                          <div className="flex items-center gap-1.5 text-charcoal-800 font-medium">
                            <Truck className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                            <span>{pickup.assigned_staff_name.split(" ")[0]} {pickup.assigned_staff_name.split(" ")[1]}</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => openAssignModal(pickup)}
                            className="px-2 py-1 rounded text-[11px] bg-signal/15 text-charcoal-900 hover:bg-signal/25 font-bold transition-colors border border-signal/30 flex items-center gap-1"
                          >
                            <UserCheck className="w-3 h-3 text-forest-800" />
                            Assign Route
                          </button>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusPill
                          variant={
                            pickup.status === "completed"
                              ? "success"
                              : pickup.status === "inspection" || pickup.status === "processing"
                              ? "warning"
                              : pickup.status === "pickup_failed" || pickup.status === "cancelled"
                              ? "error"
                              : "info"
                          }
                          size="sm"
                        >
                          {pickup.status}
                        </StatusPill>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openStatusModal(pickup)}
                            className="text-[11px] py-1 px-2.5 h-7"
                          >
                            Progression
                          </Button>
                          <Link href={`/track?ref=${pickup.reference_no}`}>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-[11px] py-1 px-2 h-7 text-forest-700"
                            >
                              Track
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-xs text-charcoal-500">
                      No customer submissions found matching your search and filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Assign Collection Staff */}
        {pickupToAssign && (
          <Modal
            isOpen={isAssignModalOpen}
            onClose={() => setIsAssignModalOpen(false)}
            title="Assign Collection Staff & Van"
            description={`Dispatch doorstep custody agent for reference ${pickupToAssign.reference_no}`}
            maxWidth="md"
          >
            <div className="space-y-4 pt-2">
              <div className="bg-sage-50 p-3.5 rounded-lg border border-sage-200 text-xs space-y-1">
                <span className="font-semibold text-charcoal-900 block">
                  Customer: {pickupToAssign.customer_name} (+91 {pickupToAssign.contact_phone})
                </span>
                <span className="text-charcoal-600 block">
                  Address: {pickupToAssign.address.street_address}, {pickupToAssign.address.city} - {pickupToAssign.address.postal_code}
                </span>
                <span className="text-charcoal-600 block">
                  Total Items: {pickupToAssign.total_items} device(s)
                </span>
              </div>

              <Select
                label="Select Route Staff Member *"
                options={staffList
                  .filter((s) => s.is_active)
                  .map((s) => ({
                    value: s.id,
                    label: `${s.name} (${s.zone} · ${s.vehicle_no})`,
                  }))}
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="date"
                  label="Pickup Date"
                  value={assignDate}
                  onChange={(e) => setAssignDate(e.target.value)}
                />
                <Input
                  label="Time Slot"
                  value={assignSlot}
                  onChange={(e) => setAssignSlot(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button variant="outline" size="sm" onClick={() => setIsAssignModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleConfirmAssignment}>
                  Confirm Route Assignment
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Modal: Update Status Progression */}
        {pickupToUpdate && (
          <Modal
            isOpen={isStatusModalOpen}
            onClose={() => setIsStatusModalOpen(false)}
            title="Progress Custody Status"
            description={`Sequential milestone update for ${pickupToUpdate.reference_no}`}
            maxWidth="md"
          >
            <div className="space-y-4 pt-2">
              <div className="bg-sage-50 p-3 rounded-lg border border-sage-200 text-xs">
                <span className="text-charcoal-500 font-mono block">Current Status:</span>
                <span className="font-bold text-forest-800 text-sm block mt-0.5">
                  {pickupToUpdate.status}
                </span>
              </div>

              <Select
                label="Advance to Next Milestone *"
                options={STATUS_OPTIONS}
                value={targetStatus}
                onChange={(e) => setTargetStatus(e.target.value as PickupStatus)}
              />

              <Input
                label="Operational Notes *"
                placeholder="e.g. Items verified at doorstep, barcode tags applied, transit initiated..."
                value={statusNotes}
                onChange={(e) => setStatusNotes(e.target.value)}
                helperText="Logged immutably to pickup_status_history with your timestamp."
              />

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-sage-100">
                <Button variant="outline" size="sm" onClick={() => setIsStatusModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleConfirmStatusProgression}>
                  Update Milestone
                </Button>
              </div>
            </div>
          </Modal>
        )}

        {/* Drawer/Modal: Manifest Item Details */}
        {selectedManifestPickup && (
          <Modal
            isOpen={true}
            onClose={() => setSelectedManifestPickup(null)}
            title={`Intake Manifest — ${selectedManifestPickup.reference_no}`}
            description={`${selectedManifestPickup.total_items} device(s) registered by ${selectedManifestPickup.customer_name}`}
            maxWidth="lg"
          >
            <div className="space-y-4 pt-2 max-h-[70vh] overflow-y-auto pr-1">
              {selectedManifestPickup.items.map((item, idx) => (
                <div key={item.id || idx} className="bg-sage-50/60 p-4 rounded-xl border border-sage-200 space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-sage-200">
                    <div>
                      <span className="font-mono text-forest-700 font-bold text-[11px] block">
                        Item #{idx + 1} · {item.category_name || "Hardware"}
                      </span>
                      <h4 className="font-display font-bold text-sm text-charcoal-900 mt-0.5">
                        {item.brand} {item.model_name}
                      </h4>
                    </div>
                    {item.serial_number && (
                      <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-sage-200">
                        S/N: {item.serial_number}
                      </span>
                    )}
                  </div>

                  <p className="text-charcoal-700 leading-relaxed">
                    <strong>Declared Condition:</strong> {item.condition_description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="bg-white px-2 py-0.5 rounded border border-sage-200">
                      Power: {item.powers_on ? "Powers On" : "No Power"}
                    </span>
                    <span className="bg-white px-2 py-0.5 rounded border border-sage-200">
                      Charger: {item.has_charger ? "Included" : "None"}
                    </span>
                    {item.approximate_age_years && (
                      <span className="bg-white px-2 py-0.5 rounded border border-sage-200">
                        Age: ~{item.approximate_age_years} yrs
                      </span>
                    )}
                  </div>

                  {item.images && item.images.length > 0 && (
                    <div className="pt-2">
                      <span className="text-[10px] font-mono text-charcoal-500 uppercase block mb-1.5">
                        Uploaded Photos:
                      </span>
                      <div className="flex items-center gap-2">
                        {item.images.map((imgUrl, imgIdx) => (
                          <div key={imgIdx} className="w-16 h-16 rounded-lg overflow-hidden border border-sage-300 bg-white">
                            <img src={imgUrl} alt="Device photo" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="flex justify-end pt-2">
                <Button variant="outline" size="sm" onClick={() => setSelectedManifestPickup(null)}>
                  Close Manifest
                </Button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </DashboardShell>
  );
}

