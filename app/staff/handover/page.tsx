"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  Building,
  CheckCircle2,
  Clock,
  ArrowRight,
  Truck,
  Barcode,
  Layers,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import {
  Button,
  Select,
  Input,
  StatusPill,
  DemoBadge,
  useToast,
  CircuitMotif,
} from "@/components/ui";
import { getSessionUser, signOut, type AuthSessionUser } from "@/lib/services/auth";
import { getStaffPickups, confirmHubHandover } from "@/lib/services/staff";
import { PickupWithDetails } from "@/lib/services/db";

export default function StaffHandoverPage() {
  const toast = useToast();
  const [user, setUser] = useState<AuthSessionUser | null>(null);
  const [pickupsInVan, setPickupsInVan] = useState<PickupWithDetails[]>([]);
  const [selectedHubBay, setSelectedHubBay] = useState("Bay 1 - Rapid Laptops & Mobile Diagnostics Station");
  const [receiverName, setReceiverName] = useState("Suman Rao (Hub Intake Supervisor)");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadData = async () => {
    const list = await getStaffPickups();
    // Only items picked up and awaiting facility handover
    setPickupsInVan(list.filter((p) => p.status === "picked_up"));
  };

  useEffect(() => {
    getSessionUser().then((u) => {
      if (u) setUser(u);
    });
    loadData();
  }, []);

  const handleConfirmBatchHandover = async () => {
    if (pickupsInVan.length === 0) return;
    setIsSubmitting(true);
    try {
      const refs = pickupsInVan.map((p) => p.reference_no);
      await confirmHubHandover({
        pickupReferences: refs,
        hubBay: selectedHubBay,
        receiverStaffName: receiverName,
      });

      toast.success(
        "Facility Handover Completed",
        `${refs.length} pickup batches successfully transferred to ${selectedHubBay}.`
      );
      loadData();
    } catch (err) {
      toast.error("Handover Failed", "An error occurred during facility transfer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const navItems = [
    { label: "Assigned Routes", href: "/staff/dashboard", icon: Truck },
    {
      label: "Facility Handover",
      href: "/staff/handover",
      icon: Package,
      badge: pickupsInVan.length > 0 ? `${pickupsInVan.length}` : undefined,
    },
    { label: "Upcoming Schedule", href: "/staff/schedule", icon: Clock },
    { label: "Completed History", href: "/staff/completed", icon: CheckCircle2 },
  ];

  const totalHardwareUnits = pickupsInVan.reduce((acc, p) => acc + p.total_items, 0);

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
        { label: "Staff Console", href: "/staff/dashboard" },
        { label: "Facility Handover" },
      ]}
    >
      <div className="space-y-8 text-left relative">
        <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-display font-bold uppercase tracking-wider text-forest-700">
                Central Sorting & Diagnostic Hub (Peenya Bay 1-4)
              </span>
              <DemoBadge />
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Facility Custody Handover
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
              Offload collected electronics from vehicle transit storage into the diagnostic bay. Scans batch barcodes into hardware intake queue.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1.5 rounded-lg border border-sage-200 font-bold">
              {pickupsInVan.length} Batches ({totalHardwareUnits} units) In Van Storage
            </span>
          </div>
        </div>

        {/* Van Storage & Transfer Workflow Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Van Storage Inventory */}
          <div className="lg:col-span-7 bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sage-100">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-forest-700" />
                <h3 className="font-display font-bold text-base text-charcoal-900">
                  Cargo Crate Inventory (Awaiting Facility Ingestion)
                </h3>
              </div>
              <span className="text-xs text-charcoal-500 font-mono">
                Van KA-01-EV-4421
              </span>
            </div>

            {pickupsInVan.length > 0 ? (
              <div className="space-y-3">
                {pickupsInVan.map((pickup) => (
                  <div
                    key={pickup.id}
                    className="p-4 rounded-xl border border-sage-200 bg-sage-50/40 space-y-3 text-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-forest-900">
                            {pickup.reference_no}
                          </span>
                          <span className="bg-sage-100 text-forest-800 font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-sage-200 uppercase">
                            {pickup.submission_type}
                          </span>
                        </div>
                        <span className="text-charcoal-600">
                          Contributor: {pickup.customer_name} ({pickup.address.city})
                        </span>
                      </div>
                      <StatusPill variant="forest" size="sm">
                        In Van Cargo
                      </StatusPill>
                    </div>

                    <div className="bg-white p-3 rounded-lg border border-sage-200 divide-y divide-sage-100 space-y-2">
                      {pickup.items.map((item, idx) => (
                        <div key={item.id || idx} className={idx > 0 ? "pt-2" : ""}>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-charcoal-900">
                              {item.brand} {item.model_name}
                            </span>
                            <span className="font-mono text-[11px] text-forest-700 font-bold">
                              Tag: RL-DEV-{pickup.reference_no.replace("RL-PK-", "")}-0{idx + 1}
                            </span>
                          </div>
                          <span className="text-[11px] text-charcoal-500 block truncate">
                            {item.condition_description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-charcoal-500 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-forest-700 mx-auto" />
                <h4 className="font-display font-bold text-charcoal-900 text-sm">
                  Van Cargo is Clear
                </h4>
                <p className="max-w-xs mx-auto">
                  All collected customer units have been handed over to the diagnostic facility hub. Zero items remaining in transit.
                </p>
                <Link href="/staff/dashboard">
                  <Button variant="outline" size="sm" className="mt-3">
                    Return to Active Route
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Right: Hub Handover Submission Panel */}
          <div className="lg:col-span-5 bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-5 text-xs">
            <div className="flex items-center gap-2 pb-3 border-b border-sage-100">
              <Building className="w-4 h-4 text-forest-700" />
              <h3 className="font-display font-bold text-base text-charcoal-900">
                Facility Ingestion Protocol
              </h3>
            </div>

            <div className="space-y-4">
              <Select
                label="Target Diagnostics & Intake Bay *"
                options={[
                  {
                    value: "Bay 1 - Rapid Laptops & Mobile Diagnostics Station",
                    label: "Bay 1 - Rapid Laptops & Mobile Diagnostics Station",
                  },
                  {
                    value: "Bay 2 - Workstations, Motherboards & Heavy Hardware Bay",
                    label: "Bay 2 - Workstations, Motherboards & Heavy Hardware Bay",
                  },
                  {
                    value: "Bay 3 - Unrepairable Shred & Smelting Manifest Bay",
                    label: "Bay 3 - Unrepairable Shred & Smelting Manifest Bay",
                  },
                ]}
                value={selectedHubBay}
                onChange={(e) => setSelectedHubBay(e.target.value)}
              />

              <Input
                label="Receiving Facility Technician *"
                placeholder="Supervisor signature / name"
                value={receiverName}
                onChange={(e) => setReceiverName(e.target.value)}
                helperText="Intake technician who signs custody of the tamper-evident bags."
              />

              <div className="bg-sage-50 p-3.5 rounded-lg border border-sage-200 space-y-2">
                <span className="font-bold text-charcoal-900 block">Custody Handoff Checklist</span>
                <ul className="space-y-1.5 text-charcoal-600 text-[11px]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    <span>Barcode tamper-evident seals verified intact</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    <span>Anti-static transit packaging uncompromised</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                    <span>Batch intake timestamp written to database</span>
                  </li>
                </ul>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                disabled={pickupsInVan.length === 0}
                isLoading={isSubmitting}
                onClick={handleConfirmBatchHandover}
                leftIcon={<Package className="w-4 h-4" />}
              >
                Confirm Facility Handover ({pickupsInVan.length} Batches)
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

