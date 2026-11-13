"use client";

import React from "react";
import { Plus, Trash2, Laptop, Smartphone, Monitor, Headphones, Camera, AlertCircle } from "lucide-react";
import { Input, Select, Textarea, Toggle, Button, FileDropzone } from "@/components/ui";
import { DeviceItemFormData } from "@/lib/validation/submission";

export interface DeviceIntakeStepProps {
  devices: DeviceItemFormData[];
  onChange: (devices: DeviceItemFormData[]) => void;
  errors?: Record<string, string>;
}

const CATEGORY_OPTIONS = [
  { value: "c-1", label: "Laptops & Notebooks" },
  { value: "c-2", label: "Smartphones & Tablets" },
  { value: "c-3", label: "Desktops & Workstations" },
  { value: "c-4", label: "Audio & Peripherals" },
];

export function DeviceIntakeStep({ devices, onChange, errors = {} }: DeviceIntakeStepProps) {
  const handleAddDevice = () => {
    onChange([
      ...devices,
      {
        id: `dev-${Date.now()}`,
        category_id: "c-1",
        brand: "",
        model_name: "",
        approximate_age_years: 3,
        powers_on: true,
        has_charger: false,
        condition_description: "",
        serial_number: "",
        images: [],
      },
    ]);
  };

  const handleRemoveDevice = (index: number) => {
    if (devices.length <= 1) return;
    const updated = [...devices];
    updated.splice(index, 1);
    onChange(updated);
  };

  const handleUpdateDevice = <K extends keyof DeviceItemFormData>(
    index: number,
    field: K,
    value: DeviceItemFormData[K]
  ) => {
    const updated = [...devices];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    onChange(updated);
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-display font-bold text-charcoal-900">
              Step 1: Device Intake Specification
            </h3>
            <p className="text-sm text-charcoal-600 mt-1">
              Add all electronics you wish to hand over. Each item undergoes an individual multi-point bench inspection.
            </p>
          </div>
          <span className="text-xs font-mono bg-sage-100 text-forest-800 px-3 py-1 rounded-full font-semibold border border-sage-200">
            {devices.length} {devices.length === 1 ? "Device" : "Devices"} Added
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {devices.map((device, idx) => {
          const itemPrefix = `item_${idx}`;
          return (
            <div
              key={device.id || `dev-${idx}`}
              className="bg-white border border-sage-200 rounded-xl p-6 sm:p-8 shadow-xs relative transition-all duration-200 hover:border-sage-300"
            >
              {/* Header for item */}
              <div className="flex items-center justify-between pb-4 border-b border-sage-100 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-forest-50 border border-forest-100 text-forest-700 flex items-center justify-center font-display font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-charcoal-900">
                      {device.brand && device.model_name
                        ? `${device.brand} ${device.model_name}`
                        : `Device #${idx + 1}`}
                    </h4>
                    <span className="text-xs text-charcoal-500 font-mono">
                      {CATEGORY_OPTIONS.find((c) => c.value === device.category_id)?.label || "Select Category"}
                    </span>
                  </div>
                </div>

                {devices.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDevice(idx)}
                    className="text-status-error-text hover:bg-status-error-bg"
                    leftIcon={<Trash2 className="w-4 h-4" />}
                  >
                    Remove
                  </Button>
                )}
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Select
                  label="Device Category *"
                  options={CATEGORY_OPTIONS}
                  value={device.category_id}
                  onChange={(e) => handleUpdateDevice(idx, "category_id", e.target.value)}
                  error={errors[`${itemPrefix}_category`]}
                />

                <Input
                  label="Brand / Manufacturer *"
                  placeholder="e.g. Apple, Dell, Lenovo, HP, Samsung"
                  value={device.brand}
                  onChange={(e) => handleUpdateDevice(idx, "brand", e.target.value)}
                  error={errors[`${itemPrefix}_brand`]}
                />

                <Input
                  label="Model Name or Series *"
                  placeholder="e.g. ThinkPad T490, MacBook Pro 13, iPad 8"
                  value={device.model_name}
                  onChange={(e) => handleUpdateDevice(idx, "model_name", e.target.value)}
                  error={errors[`${itemPrefix}_model`]}
                />

                <Input
                  label="Approximate Age (Years) *"
                  type="number"
                  min={0}
                  max={30}
                  value={device.approximate_age_years ?? 3}
                  onChange={(e) =>
                    handleUpdateDevice(idx, "approximate_age_years", parseInt(e.target.value) || 0)
                  }
                  helperText="Helps determine component generation and salvageability"
                />

                <Input
                  label="Serial Number or IMEI (Optional)"
                  placeholder="e.g. C02G415UQ6L4"
                  value={device.serial_number || ""}
                  onChange={(e) => handleUpdateDevice(idx, "serial_number", e.target.value)}
                  helperText="Used for diagnostic intake verification and custody tracking"
                />

                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pt-2">
                  <div className="flex items-center gap-3 bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 flex-1 w-full">
                    <Toggle
                      checked={device.powers_on}
                      onChange={(checked) => handleUpdateDevice(idx, "powers_on", checked)}
                    />
                    <div>
                      <span className="text-xs font-semibold text-charcoal-900 block">Powers On</span>
                      <span className="text-[11px] text-charcoal-500 block">
                        {device.powers_on ? "Turns on and shows display" : "No power response or boots to black"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-sage-50/70 p-3.5 rounded-lg border border-sage-200 flex-1 w-full">
                    <Toggle
                      checked={device.has_charger}
                      onChange={(checked) => handleUpdateDevice(idx, "has_charger", checked)}
                    />
                    <div>
                      <span className="text-xs font-semibold text-charcoal-900 block">Original Charger</span>
                      <span className="text-[11px] text-charcoal-500 block">
                        {device.has_charger ? "Charger / adapter included" : "Device only (no adapter)"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Textarea
                    label="Physical & Operational Condition Details *"
                    placeholder="Describe cosmetic condition, screen status, keyboard wear, battery backup, port defects, or missing components..."
                    value={device.condition_description}
                    onChange={(e) => handleUpdateDevice(idx, "condition_description", e.target.value)}
                    rows={3}
                    error={errors[`${itemPrefix}_condition`]}
                    helperText="Please be as honest as possible. Clear descriptions ensure prompt diagnostic verification."
                  />
                </div>

                {/* Per-device Photos Dropzone */}
                <div className="md:col-span-2 pt-2">
                  <FileDropzone
                    label={`Photos for Device #${idx + 1}`}
                    helperText="Upload up to 4 clear photos showing the front, back, ports, and any cosmetic flaws or cracks."
                    maxFiles={4}
                    files={(device.images || []).map((imgUrl, imgIdx) => ({
                      id: `img-${imgIdx}`,
                      previewUrl: imgUrl,
                      name: `photo-${imgIdx + 1}.jpg`,
                    }))}
                    onChange={(fileItems) => {
                      const urls = fileItems.map((f) => f.previewUrl);
                      handleUpdateDevice(idx, "images", urls);
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Device Button */}
      <div className="flex justify-start">
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={handleAddDevice}
          leftIcon={<Plus className="w-4 h-4" />}
          className="border-dashed border-sage-300 hover:border-forest-600 bg-white"
        >
          Add Another Device
        </Button>
      </div>
    </div>
  );
}

