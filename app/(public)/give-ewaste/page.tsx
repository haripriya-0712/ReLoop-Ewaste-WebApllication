"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Clock, Recycle, Sparkles } from "lucide-react";
import { Stepper, Button, DemoBadge, CircuitMotif } from "@/components/ui";
import { DeviceIntakeStep } from "@/components/features/submission/DeviceIntakeStep";
import { PathwayChoiceStep } from "@/components/features/submission/PathwayChoiceStep";
import { AddressScheduleStep } from "@/components/features/submission/AddressScheduleStep";
import { ReviewAndSubmitStep } from "@/components/features/submission/ReviewAndSubmitStep";
import { SubmissionSuccessModal } from "@/components/features/submission/SubmissionSuccessModal";
import { DeviceItemFormData, PickupAddressFormData, PickupScheduleFormData } from "@/lib/validation/submission";
import { SubmissionType } from "@/types/database";
import { createEwasteSubmission, PickupWithDetails } from "@/lib/services/db";

const STEPS = [
  { id: "devices", title: "Devices", description: "Intake & Photos" },
  { id: "pathway", title: "Pathway", description: "Sell vs. Donate" },
  { id: "pickup", title: "Doorstep Pickup", description: "Address & Slot" },
  { id: "review", title: "Review & Dispatch", description: "Verify Manifest" },
];

export default function GiveEwastePage() {
  const [currentStep, setCurrentStep] = useState(0);

  // Form State
  const [devices, setDevices] = useState<DeviceItemFormData[]>([
    {
      id: "dev-initial",
      category_id: "c-1",
      brand: "Lenovo",
      model_name: "ThinkPad T480 (Core i5 / 16GB)",
      approximate_age_years: 4,
      powers_on: true,
      has_charger: true,
      condition_description: "Powers on cleanly, battery retains ~2 hours charge, light scratches on top lid, keyboard operational.",
      serial_number: "PF18M92Q",
      images: [
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
      ],
    },
  ]);

  const [submissionType, setSubmissionType] = useState<SubmissionType>("sell");

  const [address, setAddress] = useState<PickupAddressFormData>({
    street_address: "402 Palm Grove Enclave, 12th Main Road",
    apartment_suite: "Tower B, Flat 402",
    city: "Bengaluru",
    state: "Karnataka",
    postal_code: "560038",
    landmark: "Opposite Indiranagar Club",
    contact_phone: "9876543210",
  });

  const [schedule, setSchedule] = useState<PickupScheduleFormData>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return {
      scheduled_date: tomorrow.toISOString().split("T")[0],
      scheduled_time_slot: "09:00 - 12:00 (Morning)",
    };
  });

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdPickup, setCreatedPickup] = useState<PickupWithDetails | null>(null);

  // Step Validation
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 0) {
      if (!devices || devices.length === 0) {
        newErrors.general = "Please add at least one device.";
      }
      devices.forEach((dev, idx) => {
        const prefix = `item_${idx}`;
        if (!dev.category_id) newErrors[`${prefix}_category`] = "Category is required";
        if (!dev.brand.trim()) newErrors[`${prefix}_brand`] = "Brand is required";
        if (!dev.model_name.trim()) newErrors[`${prefix}_model`] = "Model is required";
        if (!dev.condition_description.trim() || dev.condition_description.length < 10) {
          newErrors[`${prefix}_condition`] = "Condition description must be at least 10 characters";
        }
      });
    } else if (step === 2) {
      if (!address.street_address.trim() || address.street_address.length < 5) {
        newErrors.street_address = "Street address must be at least 5 characters";
      }
      if (!address.city.trim()) newErrors.city = "City is required";
      if (!address.state.trim()) newErrors.state = "State is required";
      if (!/^[1-9][0-9]{5}$/.test(address.postal_code.trim())) {
        newErrors.postal_code = "Enter a valid 6-digit PIN code";
      }
      if (!/^[6-9]\d{9}$/.test(address.contact_phone.trim())) {
        newErrors.contact_phone = "Enter a valid 10-digit mobile number";
      }
      if (!schedule.scheduled_date) {
        newErrors.scheduled_date = "Select a pickup date";
      }
    } else if (step === 3) {
      if (!acceptTerms) {
        newErrors.terms = "You must acknowledge that valuations are finalized only post-inspection.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const pickup = await createEwasteSubmission({
        submission_type: submissionType,
        items: devices,
        address,
        schedule,
        customer_name: "Aarav Sharma",
      });

      setCreatedPickup(pickup);
    } catch (err) {
      console.error("Submission failed", err);
      setErrors({ general: "Failed to dispatch submission. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 relative">
      <CircuitMotif variant="trace" className="opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
              Certified Doorstep Collection
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 tracking-tight">
            Give E-Waste to ReLoop
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-2xl">
            Submit unwanted electronics for certified intake. Choose fair post-inspection valuation or zero-landfill responsible donation.
          </p>
        </div>

        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Link>
      </div>

      {/* Multi-step Stepper Indicator */}
      <div className="bg-white border border-sage-200 rounded-xl p-5 shadow-xs">
        <Stepper
          steps={STEPS}
          currentStep={currentStep}
          onStepClick={(stepIdx) => {
            if (stepIdx < currentStep) {
              setCurrentStep(stepIdx);
            }
          }}
        />
      </div>

      {/* Step Content Card */}
      <div className="transition-all duration-300">
        {currentStep === 0 && (
          <DeviceIntakeStep
            devices={devices}
            onChange={setDevices}
            errors={errors}
          />
        )}

        {currentStep === 1 && (
          <PathwayChoiceStep
            submissionType={submissionType}
            onChange={setSubmissionType}
          />
        )}

        {currentStep === 2 && (
          <AddressScheduleStep
            address={address}
            schedule={schedule}
            onAddressChange={setAddress}
            onScheduleChange={setSchedule}
            errors={errors}
          />
        )}

        {currentStep === 3 && (
          <ReviewAndSubmitStep
            devices={devices}
            submissionType={submissionType}
            address={address}
            schedule={schedule}
            acceptTerms={acceptTerms}
            onAcceptTermsChange={setAcceptTerms}
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
            termsError={errors.terms}
          />
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between border-t border-sage-200 pt-6">
        <div>
          {currentStep > 0 && (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handlePrev}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Previous Step
            </Button>
          )}
        </div>

        <div>
          {currentStep < STEPS.length - 1 && (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleNext}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Continue to {STEPS[currentStep + 1].title}
            </Button>
          )}
        </div>
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-sage-100 text-xs text-charcoal-600">
        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-3.5">
          <ShieldCheck className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-800 block">NIST 800-88 Data Sanitization</strong>
            <span>All storage drives wiped to certified data sanitization standards before routing.</span>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-3.5">
          <Clock className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-800 block">48-Hour Diagnostic Turnaround</strong>
            <span>Bench testing and binding valuation issued within 48 hours of facility receipt.</span>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-3.5">
          <Recycle className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-800 block">Certified Zero Landfill</strong>
            <span>Non-repairable units processed through authorized R2 smelting and recovery partners.</span>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {createdPickup && (
        <SubmissionSuccessModal
          isOpen={true}
          onClose={() => setCreatedPickup(null)}
          referenceNo={createdPickup.reference_no}
          itemCount={createdPickup.total_items}
          scheduledDate={createdPickup.scheduled_date}
          timeSlot={createdPickup.scheduled_time_slot}
          submissionType={createdPickup.submission_type}
        />
      )}
    </div>
  );
}
