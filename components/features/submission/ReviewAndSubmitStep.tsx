"use client";

import React from "react";
import { CheckCircle2, MapPin, Calendar, Clock, DollarSign, HeartHandshake, ShieldCheck, AlertCircle } from "lucide-react";
import { Checkbox, Button, CircuitMotif } from "@/components/ui";
import { DeviceItemFormData, PickupAddressFormData, PickupScheduleFormData } from "@/lib/validation/submission";
import { SubmissionType } from "@/types/database";

export interface ReviewAndSubmitStepProps {
  devices: DeviceItemFormData[];
  submissionType: SubmissionType;
  address: PickupAddressFormData;
  schedule: PickupScheduleFormData;
  acceptTerms: boolean;
  onAcceptTermsChange: (checked: boolean) => void;
  isSubmitting: boolean;
  onSubmit: () => void;
  termsError?: string;
}

export function ReviewAndSubmitStep({
  devices,
  submissionType,
  address,
  schedule,
  acceptTerms,
  onAcceptTermsChange,
  isSubmitting,
  onSubmit,
  termsError,
}: ReviewAndSubmitStepProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-display font-bold text-charcoal-900">
          Step 4: Final Verification & Confirmation
        </h3>
        <p className="text-sm text-charcoal-600 mt-1">
          Review your intake manifest, pathway preferences, and scheduled pickup details before dispatching.
        </p>
      </div>

      {/* Review Manifest Card */}
      <div className="bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs relative">
        <CircuitMotif variant="corner" className="opacity-15 pointer-events-none" />

        {/* Top Header Summary */}
        <div className="bg-sage-50/80 px-6 py-4 border-b border-sage-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-forest-700 text-white flex items-center justify-center font-display font-bold text-sm">
              {devices.length}
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-mono text-charcoal-500 font-semibold">
                Custody Intake Manifest
              </span>
              <h4 className="font-display font-bold text-sm text-charcoal-900">
                {devices.length} {devices.length === 1 ? "Device" : "Devices"} Registered
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-charcoal-500 font-medium">Selected Pathway:</span>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-bold bg-white border border-sage-300 text-forest-800">
              {submissionType === "sell" ? (
                <>
                  <DollarSign className="w-3.5 h-3.5 text-forest-700" />
                  <span>Sell to ReLoop (Post-Inspection Valuation)</span>
                </>
              ) : (
                <>
                  <HeartHandshake className="w-3.5 h-3.5 text-forest-700" />
                  <span>Free Zero-Landfill Donation</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Devices List */}
        <div className="p-6 divide-y divide-sage-100 space-y-6">
          {devices.map((device, idx) => (
            <div key={device.id || idx} className={idx > 0 ? "pt-6" : ""}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-forest-700 bg-forest-50 px-2 py-0.5 rounded">
                      #{idx + 1}
                    </span>
                    <h5 className="font-display font-bold text-base text-charcoal-900">
                      {device.brand} {device.model_name}
                    </h5>
                    <span className="text-xs text-charcoal-500">
                      (~{device.approximate_age_years ?? 3} years old)
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-600 pt-1 leading-relaxed max-w-2xl">
                    <strong className="text-charcoal-800 font-medium">Condition Note:</strong>{" "}
                    {device.condition_description || "Standard operational condition stated."}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-mono">
                    <span className="bg-sage-100 text-charcoal-700 px-2 py-0.5 rounded">
                      Power: {device.powers_on ? "Powers On" : "No Power"}
                    </span>
                    <span className="bg-sage-100 text-charcoal-700 px-2 py-0.5 rounded">
                      Charger: {device.has_charger ? "Included" : "Not Included"}
                    </span>
                    {device.serial_number && (
                      <span className="bg-sage-100 text-charcoal-700 px-2 py-0.5 rounded">
                        S/N: {device.serial_number}
                      </span>
                    )}
                  </div>
                </div>

                {/* Device Photos Preview Thumbnails */}
                {device.images && device.images.length > 0 && (
                  <div className="flex items-center gap-2 shrink-0">
                    {device.images.map((imgUrl, imgIdx) => (
                      <div
                        key={imgIdx}
                        className="w-14 h-14 rounded-lg overflow-hidden border border-sage-200 bg-sage-50"
                      >
                        <img
                          src={imgUrl}
                          alt={`Device thumbnail ${imgIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Address and Scheduling Summary Strip */}
        <div className="bg-sage-50/60 p-6 border-t border-sage-200 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500">
              <MapPin className="w-3.5 h-3.5 text-forest-700" />
              <span>Doorstep Pickup Address</span>
            </div>
            <p className="text-xs text-charcoal-800 font-medium leading-relaxed">
              {address.street_address}
              {address.apartment_suite && `, ${address.apartment_suite}`}
              <br />
              {address.landmark && `Landmark: ${address.landmark}, `}
              {address.city}, {address.state} - {address.postal_code}
            </p>
            <p className="text-xs text-charcoal-600 font-mono">
              Phone: +91 {address.contact_phone}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-charcoal-500">
              <Calendar className="w-3.5 h-3.5 text-forest-700" />
              <span>Scheduled Arrival Slot</span>
            </div>
            <p className="text-xs text-charcoal-800 font-medium leading-relaxed">
              Date: <strong className="font-semibold text-charcoal-900">{schedule.scheduled_date}</strong>
              <br />
              Time Window: <strong className="font-semibold text-charcoal-900">{schedule.scheduled_time_slot}</strong>
            </p>
            <p className="text-[11px] text-charcoal-500">
              You will receive an SMS tracking link and arrival confirmation 1 hour prior to pickup.
            </p>
          </div>
        </div>
      </div>

      {/* Mandatory Terms & Honesty Acknowledgment */}
      <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
        <Checkbox
          checked={acceptTerms}
          onChange={(e) => onAcceptTermsChange(e.target.checked)}
          label={
            <span className="text-xs font-medium text-charcoal-800 leading-relaxed">
              I certify that I am the rightful owner of the submitted electronics, and acknowledge that all valuations and payout offers are calculated strictly <strong>after physical diagnostic bench testing</strong> at ReLoop facilities. I understand that I am free to accept the offer or request free return.
            </span>
          }
          error={termsError}
        />
      </div>

      {/* Submit Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2 text-xs text-charcoal-500">
          <ShieldCheck className="w-4 h-4 text-forest-700" />
          <span>Encrypted custody trail & zero-landfill guarantee</span>
        </div>

        <Button
          type="button"
          size="lg"
          isLoading={isSubmitting}
          onClick={onSubmit}
          className="w-full sm:w-auto px-8"
        >
          Confirm & Dispatch Pickup Request
        </Button>
      </div>
    </div>
  );
}

