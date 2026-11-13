"use client";

import React from "react";
import { MapPin, Calendar, Clock, Truck, Sparkles } from "lucide-react";
import { Input, Select, Button } from "@/components/ui";
import { PickupAddressFormData, PickupScheduleFormData } from "@/lib/validation/submission";

export interface AddressScheduleStepProps {
  address: PickupAddressFormData;
  schedule: PickupScheduleFormData;
  onAddressChange: (address: PickupAddressFormData) => void;
  onScheduleChange: (schedule: PickupScheduleFormData) => void;
  errors?: Record<string, string>;
}

const TIME_SLOTS = [
  { value: "09:00 - 12:00 (Morning)", label: "Morning: 09:00 AM – 12:00 PM" },
  { value: "13:00 - 16:00 (Afternoon)", label: "Afternoon: 01:00 PM – 04:00 PM" },
  { value: "17:00 - 20:00 (Evening)", label: "Evening: 05:00 PM – 08:00 PM" },
];

export function AddressScheduleStep({
  address,
  schedule,
  onAddressChange,
  onScheduleChange,
  errors = {},
}: AddressScheduleStepProps) {
  // Quick-fill demo address helper
  const handleQuickFillDemo = () => {
    onAddressChange({
      street_address: "402 Palm Grove Enclave, 12th Main Road",
      apartment_suite: "Tower B, Flat 402",
      city: "Bengaluru",
      state: "Karnataka",
      postal_code: "560038",
      landmark: "Opposite Indiranagar Club",
      contact_phone: "9876543210",
    });

    // Default to tomorrow's date formatted as YYYY-MM-DD
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split("T")[0];

    onScheduleChange({
      scheduled_date: dateStr,
      scheduled_time_slot: "09:00 - 12:00 (Morning)",
    });
  };

  const updateAddress = <K extends keyof PickupAddressFormData>(
    field: K,
    value: PickupAddressFormData[K]
  ) => {
    onAddressChange({
      ...address,
      [field]: value,
    });
  };

  // Get tomorrow's date string for input min attribute
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-display font-bold text-charcoal-900">
            Step 3: Doorstep Pickup & Scheduling
          </h3>
          <p className="text-sm text-charcoal-600 mt-1">
            Specify where and when our logistics agent should arrive to collect and barcode your devices.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleQuickFillDemo}
          className="border-dashed border-forest-600 text-forest-700 hover:bg-forest-50"
          leftIcon={<Sparkles className="w-3.5 h-3.5 text-signal" />}
        >
          Quick-Fill Demo Address
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Pickup Address */}
        <div className="lg:col-span-2 bg-white border border-sage-200 rounded-xl p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-sage-100">
            <MapPin className="w-4 h-4 text-forest-700" />
            <h4 className="font-display font-bold text-base text-charcoal-900">
              Pickup Location Address
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Input
                label="Street Address / Building Name *"
                placeholder="e.g. 402 Palm Grove Enclave, 12th Main Road"
                value={address.street_address}
                onChange={(e) => updateAddress("street_address", e.target.value)}
                error={errors.street_address}
              />
            </div>

            <Input
              label="Apartment / Suite / Floor (Optional)"
              placeholder="e.g. Tower B, Flat 402"
              value={address.apartment_suite || ""}
              onChange={(e) => updateAddress("apartment_suite", e.target.value)}
            />

            <Input
              label="Landmark (Optional)"
              placeholder="e.g. Opposite Indiranagar Club"
              value={address.landmark || ""}
              onChange={(e) => updateAddress("landmark", e.target.value)}
            />

            <Input
              label="City *"
              placeholder="e.g. Bengaluru, Mumbai, Delhi NCR"
              value={address.city}
              onChange={(e) => updateAddress("city", e.target.value)}
              error={errors.city}
            />

            <Input
              label="State *"
              placeholder="e.g. Karnataka, Maharashtra, Delhi"
              value={address.state}
              onChange={(e) => updateAddress("state", e.target.value)}
              error={errors.state}
            />

            <Input
              label="PIN Code (6 Digits) *"
              placeholder="560038"
              value={address.postal_code}
              onChange={(e) => updateAddress("postal_code", e.target.value)}
              error={errors.postal_code}
            />

            <Input
              label="Contact Phone Number *"
              placeholder="9876543210"
              value={address.contact_phone}
              onChange={(e) => updateAddress("contact_phone", e.target.value)}
              error={errors.contact_phone}
              helperText="Field collection staff will call this number prior to arrival"
            />
          </div>
        </div>

        {/* Right Column: Time Slot & Logistics Info */}
        <div className="space-y-6">
          <div className="bg-white border border-sage-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-sage-100">
              <Calendar className="w-4 h-4 text-forest-700" />
              <h4 className="font-display font-bold text-base text-charcoal-900">
                Preferred Slot
              </h4>
            </div>

            <Input
              type="date"
              label="Collection Date *"
              min={minDate}
              value={schedule.scheduled_date}
              onChange={(e) =>
                onScheduleChange({
                  ...schedule,
                  scheduled_date: e.target.value,
                })
              }
              error={errors.scheduled_date}
            />

            <Select
              label="Time Window *"
              options={TIME_SLOTS}
              value={schedule.scheduled_time_slot}
              onChange={(e) =>
                onScheduleChange({
                  ...schedule,
                  scheduled_time_slot: e.target.value as any,
                })
              }
              error={errors.scheduled_time_slot}
            />
          </div>

          {/* Secure Handover Callout */}
          <div className="bg-sage-50 border border-sage-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-forest-800 font-display font-bold text-xs uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              <span>Doorstep Custody Protocol</span>
            </div>
            <ul className="text-xs text-charcoal-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-600 mt-1.5 shrink-0" />
                <span>Our agent arrives with anti-static bubble sleeves and hard-shell transport crates.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-600 mt-1.5 shrink-0" />
                <span>Unique tamper-evident barcode tags applied to each device in your presence.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-600 mt-1.5 shrink-0" />
                <span>Instant digital handover receipt sent to your phone via SMS.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

