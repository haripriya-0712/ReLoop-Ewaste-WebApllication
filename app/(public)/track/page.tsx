"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  ArrowLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Truck,
  Cpu,
  Layers,
  Recycle,
  DollarSign,
  ShieldCheck,
  Building,
  User,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  Button,
  Input,
  DemoBadge,
  CircuitMotif,
  StatusPill,
  Timeline,
  TimelineEvent,
  EmptyState,
} from "@/components/ui";
import {
  getPickupByReference,
  getAllPickups,
  respondToOffer,
  PickupWithDetails,
  InspectedItemDetail,
} from "@/lib/services/db";
import { PickupStatus } from "@/types/database";

const STATUS_LABELS: Record<PickupStatus, string> = {
  pickup_requested: "Request Received",
  collection_assigned: "Staff Assigned",
  pickup_scheduled: "Pickup Scheduled",
  picked_up: "Collected from Doorstep",
  received_at_facility: "Received at Hub",
  inspection: "Hardware Bench Diagnostics",
  processing: "Outcome Routing & Processing",
  completed: "Process Completed & Payout Dispatched",
  pickup_failed: "Pickup Attempt Failed",
  cancelled: "Request Cancelled",
};

function TrackContent() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [referenceQuery, setReferenceQuery] = useState(initialRef);
  const [phoneQuery, setPhoneQuery] = useState("");
  const [selectedPickup, setSelectedPickup] = useState<PickupWithDetails | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Auto-search if ref is in URL
  useEffect(() => {
    if (initialRef) {
      setReferenceQuery(initialRef);
      handleSearch(initialRef);
    } else {
      // Default to the first demo pickup to show a rich UI immediately
      handleSearch("RL-PK-88102");
    }
  }, [initialRef]);

  const handleSearch = async (refToSearch?: string) => {
    const ref = refToSearch || referenceQuery;
    if (!ref.trim()) {
      setSearchError("Please enter a pickup reference number (e.g. RL-PK-88102)");
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setActionSuccess(null);

    try {
      const result = await getPickupByReference(ref, phoneQuery || undefined);
      if (result) {
        setSelectedPickup(result);
      } else {
        setSelectedPickup(null);
        setSearchError(
          `No pickup request found for reference "${ref}". Verify the reference or try one of the quick demo reference numbers below.`
        );
      }
    } catch (err) {
      console.error(err);
      setSearchError("Error searching for pickup request. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleOfferResponse = async (accept: boolean) => {
    if (!selectedPickup) return;
    try {
      const updated = await respondToOffer(selectedPickup.reference_no, accept);
      if (updated) {
        setSelectedPickup({ ...updated });
        setActionSuccess(
          accept
            ? `Offer of ₹${updated.final_offer?.toLocaleString("en-IN")} accepted! IMPS payout scheduled.`
            : "Offer declined. Free return dispatch initiated to your registered address."
        );
      }
    } catch (err) {
      console.error("Failed to respond to offer", err);
    }
  };

  // Convert history items to Timeline events
  const timelineEvents: TimelineEvent[] = (selectedPickup?.history || []).map((h) => {
    const isCompleted = true;
    return {
      id: h.id,
      title: STATUS_LABELS[h.to_status] || h.to_status,
      timestamp: new Date(h.created_at).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      description: h.notes || undefined,
      status: "completed",
      actor: h.actor_name,
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 relative">
      <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
              Live Custody & Diagnostic Audit Trail
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 tracking-tight">
            Track Pickup Request
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-2xl">
            Real-time status tracking across all 8 milestones from doorstep collection to hardware diagnostic inspection and payout.
          </p>
        </div>

        <Link href="/give-ewaste">
          <Button variant="outline" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
            New Submission
          </Button>
        </Link>
      </div>

      {/* Lookup Bar & Quick Demo Selectors */}
      <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="grid grid-cols-1 sm:grid-cols-12 gap-3"
        >
          <div className="sm:col-span-6">
            <Input
              placeholder="Enter Reference (e.g. RL-PK-88102)"
              value={referenceQuery}
              onChange={(e) => setReferenceQuery(e.target.value)}
              className="font-mono text-sm uppercase"
            />
          </div>
          <div className="sm:col-span-4">
            <Input
              placeholder="Phone (Optional verification)"
              value={phoneQuery}
              onChange={(e) => setPhoneQuery(e.target.value)}
              className="text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full"
              isLoading={isSearching}
              leftIcon={<Search className="w-4 h-4" />}
            >
              Track
            </Button>
          </div>
        </form>

        {/* Quick-test Demo Request Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-sage-100 text-xs text-charcoal-600">
          <span className="font-mono text-[11px] text-charcoal-400 font-medium">Quick Demo Records:</span>
          <button
            type="button"
            onClick={() => {
              setReferenceQuery("RL-PK-88102");
              handleSearch("RL-PK-88102");
            }}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-forest-50 text-forest-800 font-mono text-[11px] font-semibold transition-colors border border-sage-200"
          >
            RL-PK-88102 (Completed · Offer Accepted)
          </button>
          <button
            type="button"
            onClick={() => {
              setReferenceQuery("RL-PK-88105");
              handleSearch("RL-PK-88105");
            }}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-forest-50 text-forest-800 font-mono text-[11px] font-semibold transition-colors border border-sage-200"
          >
            RL-PK-88105 (Bench Inspection)
          </button>
          <button
            type="button"
            onClick={() => {
              setReferenceQuery("RL-PK-88109");
              handleSearch("RL-PK-88109");
            }}
            className="px-2.5 py-1 rounded bg-sage-100 hover:bg-forest-50 text-forest-800 font-mono text-[11px] font-semibold transition-colors border border-sage-200"
          >
            RL-PK-88109 (Pickup Scheduled)
          </button>
        </div>

        {searchError && (
          <div className="bg-status-error-bg/60 border border-status-error-border rounded-lg p-3 text-xs text-status-error-text flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{searchError}</span>
          </div>
        )}

        {actionSuccess && (
          <div className="bg-status-success-bg/60 border border-status-success-border rounded-lg p-3 text-xs text-status-success-text flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{actionSuccess}</span>
          </div>
        )}
      </div>

      {/* Selected Pickup Detail View */}
      {selectedPickup ? (
        <div className="space-y-8">
          {/* Top Status & Summary Card */}
          <div className="bg-white border border-sage-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-sage-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-charcoal-900">
                    {selectedPickup.reference_no}
                  </span>
                  <DemoBadge />
                </div>
                <p className="text-xs text-charcoal-500 font-mono">
                  Submitted on{" "}
                  {new Date(selectedPickup.created_at).toLocaleDateString("en-IN", {
                    dateStyle: "long",
                  })}{" "}
                  by {selectedPickup.customer_name}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StatusPill
                  variant={
                    selectedPickup.status === "completed"
                      ? "success"
                      : selectedPickup.status === "inspection" ||
                        selectedPickup.status === "processing"
                      ? "warning"
                      : selectedPickup.status === "pickup_failed" ||
                        selectedPickup.status === "cancelled"
                      ? "error"
                      : "forest"
                  }
                >
                  {STATUS_LABELS[selectedPickup.status]}
                </StatusPill>
                <span className="text-xs font-mono px-3 py-1 rounded-full font-bold bg-sage-100 text-forest-800 border border-sage-200 uppercase">
                  {selectedPickup.submission_type === "sell"
                    ? "Sell Pathway"
                    : "Free Donation"}
                </span>
              </div>
            </div>

            {/* Quick Metadata Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                  Pickup Slot
                </span>
                <span className="font-semibold text-charcoal-900 block mt-0.5">
                  {selectedPickup.scheduled_date}
                </span>
                <span className="text-charcoal-600 text-[11px]">
                  {selectedPickup.scheduled_time_slot}
                </span>
              </div>

              <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                  Pickup Address
                </span>
                <span className="font-semibold text-charcoal-900 block mt-0.5 truncate">
                  {selectedPickup.address.city}, {selectedPickup.address.state}
                </span>
                <span className="text-charcoal-600 text-[11px] truncate block">
                  {selectedPickup.address.street_address}
                </span>
              </div>

              <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                  Assigned Logistics Agent
                </span>
                <span className="font-semibold text-charcoal-900 block mt-0.5">
                  {selectedPickup.assigned_staff_name || "Assigning route agent..."}
                </span>
                <span className="text-charcoal-600 text-[11px]">
                  Contact: +91 {selectedPickup.contact_phone}
                </span>
              </div>

              <div className="bg-sage-50/70 p-3.5 rounded-lg border border-sage-200">
                <span className="text-[10px] font-mono text-charcoal-400 uppercase block">
                  Verified Total Valuation
                </span>
                <span className="font-semibold text-forest-900 font-mono text-sm block mt-0.5">
                  {selectedPickup.final_offer
                    ? `₹${selectedPickup.final_offer.toLocaleString("en-IN")}`
                    : "Awaiting Diagnostic Inspection"}
                </span>
                <span className="text-charcoal-600 text-[11px]">
                  Payout: {selectedPickup.payout_status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Grid: Left = 8-Status Sequential Timeline, Right = Per-device Diagnostic Outcome */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Custody Timeline */}
            <div className="lg:col-span-5 bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-charcoal-900">
                  Custody Status Timeline
                </h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Immutable chronological audit logs from ReLoop operations.
                </p>
              </div>

              <Timeline events={timelineEvents} />
            </div>

            {/* Right: Per-Device Diagnostic Outcome */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-charcoal-900">
                    Device Intake & Diagnostic Outcomes
                  </h3>
                  <p className="text-xs text-charcoal-500 mt-0.5">
                    Individual bench test results and pathway classification per Section 7.2.
                  </p>
                </div>

                <div className="space-y-6">
                  {selectedPickup.items.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="border border-sage-200 rounded-xl p-5 bg-sage-50/30 space-y-4"
                    >
                      {/* Item Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-sage-100">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-forest-700 bg-forest-50 px-2 py-0.5 rounded border border-forest-100">
                              Item #{idx + 1}
                            </span>
                            <h4 className="font-display font-bold text-base text-charcoal-900">
                              {item.brand} {item.model_name}
                            </h4>
                          </div>
                          <span className="text-xs text-charcoal-500 font-mono block">
                            Category: {item.category_name || "Electronics"}
                            {item.serial_number && ` · S/N: ${item.serial_number}`}
                          </span>
                        </div>

                        {/* Outcome Tag */}
                        {item.inspection ? (
                          <div className="flex items-center gap-1.5">
                            {item.inspection.outcome === "refurbishment" && (
                              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold bg-forest-50 text-forest-700 border border-forest-200">
                                <Cpu className="w-3.5 h-3.5" />
                                <span>Refurbishment Route</span>
                              </span>
                            )}
                            {item.inspection.outcome === "bulk_parts_recovery" && (
                              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold bg-signal/15 text-charcoal-900 border border-signal/30">
                                <Layers className="w-3.5 h-3.5 text-forest-800" />
                                <span>Parts Recovery Route</span>
                              </span>
                            )}
                            {item.inspection.outcome === "recycling" && (
                              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold bg-sage-100 text-charcoal-800 border border-sage-300">
                                <Recycle className="w-3.5 h-3.5" />
                                <span>Certified Smelting & Recycling</span>
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs font-mono text-charcoal-500 bg-sage-100 px-2.5 py-1 rounded">
                            Diagnostics Pending
                          </span>
                        )}
                      </div>

                      {/* Diagnostic Bench Assessment Details */}
                      {item.inspection ? (
                        <div className="space-y-3 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3.5 rounded-lg border border-sage-200">
                            <div>
                              <span className="text-[10px] text-charcoal-400 font-mono uppercase block">
                                Physical & Screen
                              </span>
                              <span className="text-charcoal-700 font-medium block mt-0.5">
                                {item.inspection.screen_condition}
                              </span>
                            </div>
                            <div>
                              <span className="text-[10px] text-charcoal-400 font-mono uppercase block">
                                Battery & Power
                              </span>
                              <span className="text-charcoal-700 font-medium block mt-0.5">
                                {item.inspection.battery_condition}
                              </span>
                            </div>
                            <div className="sm:col-span-2 pt-2 border-t border-sage-100">
                              <span className="text-[10px] text-charcoal-400 font-mono uppercase block">
                                Inspector Diagnostic Notes
                              </span>
                              <p className="text-charcoal-600 mt-0.5 leading-relaxed">
                                {item.inspection.inspector_notes}
                              </p>
                              <div className="flex items-center justify-between pt-2 text-[11px] text-charcoal-400 font-mono">
                                <span>Tested by: {item.inspection.inspector_name}</span>
                                <span>
                                  {new Date(item.inspection.inspected_at).toLocaleDateString("en-IN", {
                                    dateStyle: "medium",
                                  })}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Item Offer */}
                          {item.inspection.recommended_offer && (
                            <div className="flex items-center justify-between p-3 rounded-lg bg-forest-50/70 border border-forest-200 text-forest-900">
                              <div className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-forest-700" />
                                <span className="font-semibold text-xs">
                                  Bench Verified Offer:
                                </span>
                              </div>
                              <span className="font-mono text-sm font-bold">
                                ₹{item.inspection.recommended_offer.toLocaleString("en-IN")}
                              </span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="text-xs text-charcoal-500 bg-white p-4 rounded-lg border border-sage-200 text-center">
                          <Clock className="w-4 h-4 mx-auto mb-1 text-charcoal-400 animate-spin" />
                          Bench testing scheduled. Multi-point hardware diagnostics will be posted once the device reaches the central hub.
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Offer Action Panel (If Sell pathway and Offer is Pending acceptance) */}
                {selectedPickup.submission_type === "sell" &&
                  selectedPickup.final_offer &&
                  selectedPickup.is_offer_accepted === undefined && (
                    <div className="bg-forest-50 border border-forest-200 rounded-xl p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-[11px] font-mono text-forest-700 uppercase tracking-wider font-bold">
                            Action Required
                          </span>
                          <h4 className="font-display font-bold text-lg text-forest-900">
                            Accept Verified Offer: ₹{selectedPickup.final_offer.toLocaleString("en-IN")}
                          </h4>
                          <p className="text-xs text-charcoal-600 mt-1">
                            Calculated post-inspection across all submitted hardware. Once accepted, payout is transferred via IMPS immediately.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                        <Button
                          variant="primary"
                          size="md"
                          className="w-full sm:w-auto"
                          onClick={() => handleOfferResponse(true)}
                          leftIcon={<CheckCircle2 className="w-4 h-4" />}
                        >
                          Accept Offer & Receive ₹{selectedPickup.final_offer.toLocaleString("en-IN")}
                        </Button>
                        <Button
                          variant="outline"
                          size="md"
                          className="w-full sm:w-auto text-charcoal-700 hover:text-status-error-text"
                          onClick={() => handleOfferResponse(false)}
                          leftIcon={<XCircle className="w-4 h-4" />}
                        >
                          Decline & Request Free Return
                        </Button>
                      </div>
                    </div>
                  )}

                {/* Offer Accepted Confirmation Banner */}
                {selectedPickup.is_offer_accepted === true && (
                  <div className="bg-forest-50 border border-forest-200 rounded-xl p-5 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display font-bold text-sm text-forest-900">
                        Offer Accepted — Payout Completed
                      </h5>
                      <p className="text-xs text-charcoal-600 mt-1">
                        Total valuation of ₹{selectedPickup.final_offer?.toLocaleString("en-IN")} has been dispatched to customer bank account via IMPS. Custody transfer closed.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <EmptyState
          title="Search Your Pickup Reference"
          description="Enter your 10-character pickup reference number above to inspect custody milestones, diagnostic bench reports, and valuation offers."
        />
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <Clock className="w-8 h-8 mx-auto text-forest-700 animate-spin mb-3" />
          <p className="text-sm text-charcoal-600 font-mono">Loading pickup tracker...</p>
        </div>
      }
    >
      <TrackContent />
    </Suspense>
  );
}
