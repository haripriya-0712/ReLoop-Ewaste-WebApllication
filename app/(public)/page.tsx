"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  RefreshCw,
  Wrench,
  Recycle,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  Layers,
  Box,
  Sliders,
  FileText,
  Search,
} from "lucide-react";
import {
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
  Radio,
  Toggle,
  FileDropzone,
  Modal,
  Drawer,
  Tabs,
  StatusPill,
  DemoBadge,
  RatingGrade,
  DataCard,
  StatCard,
  Stepper,
  Timeline,
  useToast,
  Tooltip,
  Skeleton,
  EmptyState,
  Breadcrumbs,
  SearchBar,
  FilterPanel,
  Table,
  ChartWrapper,
  type FileItem,
} from "@/components/ui";
import { CircuitMotif } from "@/components/ui/CircuitMotif";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";

export default function HomePage() {
  const router = useRouter();
  const toast = useToast();
  const heroRef = useRef<HTMLDivElement>(null);

  // Component preview interactive states
  const [activeTab, setActiveTab] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toggleState, setToggleState] = useState(true);
  const [checkState, setCheckState] = useState(true);
  const [radioVal, setRadioVal] = useState("sell");
  const [searchValue, setSearchValue] = useState("");
  const [filterOpen, setFilterOpen] = useState(true);
  const [activeStep, setActiveStep] = useState(1);
  const [demoFiles, setDemoFiles] = useState<FileItem[]>([]);
  const [btnLoading, setBtnLoading] = useState(false);
  const [ecoGuideTeaserInput, setEcoGuideTeaserInput] = useState("");

  // GSAP Hero Reveal Animation
  useEffect(() => {
    if (!heroRef.current) return;
    const reduced = prefersReducedMotion();
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-badge",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 }
      )
        .fromTo(
          ".hero-heading",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.3"
        )
        .fromTo(
          ".hero-desc",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          ".hero-actions",
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.3"
        )
        .fromTo(
          ".hero-card",
          { scale: 0.95, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Demo table data
  const sampleDevices = [
    {
      id: "DEV-1082",
      model: "ThinkPad T490 (2019)",
      reported: "Broken hinge, powers on",
      category: "Laptop",
      outcome: "Refurbishment",
      grade: "B",
      status: "in_testing",
    },
    {
      id: "DEV-1083",
      model: "Dell OptiPlex 7050",
      reported: "Dead power supply, intact motherboard",
      category: "Desktop",
      outcome: "Bulk Parts Recovery",
      grade: "parts",
      status: "queued_for_lot",
    },
    {
      id: "DEV-1084",
      model: "iPad Air 2 (cracked screen)",
      reported: "Heavy screen glass damage, swollen cell",
      category: "Tablet",
      outcome: "Responsible Recycling",
      grade: "D",
      status: "partner_dispatch",
    },
  ];

  return (
    <div className="relative overflow-hidden pb-20">
      {/* SECTION 1: ASYMMETRIC EDITORIAL HERO */}
      <section
        ref={heroRef}
        className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-sage-200"
      >
        {/* Subtle Circuit Background Lines */}
        <div className="absolute top-8 left-4 pointer-events-none text-sage-300">
          <CircuitMotif variant="trace" />
        </div>
        <div className="absolute top-24 right-10 pointer-events-none text-sage-300">
          <CircuitMotif variant="chip" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left 7 cols: Editorial typography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sage-100 border border-sage-300 text-forest-900 text-xs font-display font-medium">
                <span className="w-2 h-2 rounded-full bg-forest-700 animate-pulse" />
                <span>Phase 1 Foundation Live</span>
                <span className="text-charcoal-400">·</span>
                <span className="font-mono text-charcoal-600">v0.1.0 Design Tokens</span>
              </div>

              <h1 className="hero-heading text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-charcoal-900 tracking-tightest leading-[1.05]">
                E-Waste Renewed. <br />
                <span className="text-forest-700">Resources</span> Reimagined.
              </h1>

              <p className="hero-desc text-base sm:text-lg text-charcoal-600 max-w-xl leading-relaxed">
                ReLoop collects unwanted and damaged electronics from doorsteps, inspects
                every device individually, and routes each into one of three dedicated
                pathways: consumer refurbishment, bulk parts recovery for local repair
                shops, or certified material recycling.
              </p>

              {/* CTAs */}
              <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/give-ewaste">
                  <Button
                    size="lg"
                    variant="primary"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Give E-Waste
                  </Button>
                </Link>
                <Link href="/store">
                  <Button size="lg" variant="secondary">
                    Shop Refurbished
                  </Button>
                </Link>
                <Link href="/vendor-portal">
                  <Button size="lg" variant="outline">
                    Vendor Lots
                  </Button>
                </Link>
              </div>

              {/* Integrity guarantee callout */}
              <div className="pt-4 flex items-center gap-6 text-xs text-charcoal-500 font-display">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-forest-700" />
                  <span>100% Individual Unit Inspection</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-signal" />
                  <span>Verified Repair Outcomes</span>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Distinctive Asymmetric Device Card Preview */}
            <div className="lg:col-span-5">
              <div className="hero-card relative">
                {/* Circuit lines behind card */}
                <div className="absolute -top-6 -right-6 pointer-events-none text-sage-300">
                  <CircuitMotif variant="corner" />
                </div>

                <div className="rounded-2xl border border-sage-300 bg-white p-6 shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between pb-4 border-b border-sage-200">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-forest-700" />
                      <span className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-900">
                        Live Unit Lifecycle
                      </span>
                    </div>
                    <DemoBadge />
                  </div>

                  {/* Concrete device microcopy */}
                  <div className="mt-4 p-4 rounded-xl bg-sage-50 border border-sage-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-charcoal-500">ID: RL-77291</span>
                      <StatusPill variant="forest" size="sm">
                        Refurbishment
                      </StatusPill>
                    </div>
                    <h4 className="font-display font-bold text-base text-charcoal-900">
                      ThinkPad T490 · 14&quot; FHD
                    </h4>
                    <p className="text-xs text-charcoal-600 font-mono">
                      Reported: 2019 · powers on · cracked hinge · 8GB RAM
                    </p>
                  </div>

                  {/* Routing Split Visual */}
                  <div className="mt-4 space-y-2.5">
                    <span className="text-[11px] font-display uppercase tracking-wider text-charcoal-500 font-semibold">
                      Automated 3-Pathway Routing
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2.5 rounded-lg border border-forest-600/30 bg-forest-50/70">
                        <RefreshCw className="w-4 h-4 text-forest-700 mx-auto mb-1" />
                        <span className="font-display font-bold text-forest-900 block text-[11px]">
                          Refurbish
                        </span>
                        <span className="text-[9px] text-charcoal-500">To Store</span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-signal/40 bg-amber-50/50">
                        <Wrench className="w-4 h-4 text-signal mx-auto mb-1" />
                        <span className="font-display font-bold text-charcoal-900 block text-[11px]">
                          Bulk Lots
                        </span>
                        <span className="text-[9px] text-charcoal-500">To Vendors</span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-sage-300 bg-sage-100/60">
                        <Recycle className="w-4 h-4 text-sage-500 mx-auto mb-1" />
                        <span className="font-display font-bold text-charcoal-900 block text-[11px]">
                          Recycle
                        </span>
                        <span className="text-[9px] text-charcoal-500">To Partners</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-sage-200 flex items-center justify-between text-xs">
                    <span className="text-charcoal-500">Ready for QC approval</span>
                    <RatingGrade grade="B" size="sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE THREE PATHS (Preview signature interaction) */}
      <section className="py-16 sm:py-20 border-b border-sage-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-widest text-forest-700">
                The Circular Architecture
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-charcoal-900 mt-2 tracking-tight">
                Three Distinct Destinies. Zero Landfill.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-charcoal-600 max-w-md">
              We never lump devices together. Each item is individually diagnosed by a certified
              technician and routed strictly according to its salvage potential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Path 1: Refurbishment */}
            <div className="rounded-xl border border-forest-600/30 bg-forest-50/30 p-6 flex flex-col justify-between hover:border-forest-600 transition-colors">
              <div>
                <div className="w-10 h-10 rounded-lg bg-forest-700 text-white flex items-center justify-center mb-4">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <StatusPill variant="forest" size="sm">
                  Pathway 01
                </StatusPill>
                <h3 className="text-xl font-display font-bold text-charcoal-900 mt-3">
                  Refurbishment
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-2 leading-relaxed">
                  Repairable units undergo component-level servicing, thermal repasting, and
                  rigorous battery tests. Published to the ReLoop Store backed by warranty.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-forest-600/10 flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-forest-700">
                  Benefits Consumers
                </span>
                <Link
                  href="/store"
                  className="text-xs font-display font-bold text-forest-900 flex items-center gap-1 hover:underline"
                >
                  <span>Browse Store</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Path 2: Bulk Parts Recovery */}
            <div className="rounded-xl border border-amber-300/60 bg-amber-50/30 p-6 flex flex-col justify-between hover:border-signal transition-colors">
              <div>
                <div className="w-10 h-10 rounded-lg bg-charcoal-900 text-signal flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <StatusPill variant="signal" size="sm">
                  Pathway 02
                </StatusPill>
                <h3 className="text-xl font-display font-bold text-charcoal-900 mt-3">
                  Bulk Parts Recovery
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-2 leading-relaxed">
                  Devices with intact chips, screens, or chassis but uneconomical repair costs
                  are grouped into transparent bulk lots for verified local repair businesses.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-amber-200/40 flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-charcoal-900">
                  Benefits Repair Shops
                </span>
                <Link
                  href="/vendor-portal"
                  className="text-xs font-display font-bold text-charcoal-900 flex items-center gap-1 hover:underline"
                >
                  <span>Vendor Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Path 3: Responsible Recycling */}
            <div className="rounded-xl border border-sage-300 bg-sage-50/50 p-6 flex flex-col justify-between hover:border-sage-400 transition-colors">
              <div>
                <div className="w-10 h-10 rounded-lg bg-sage-200 text-forest-900 flex items-center justify-center mb-4">
                  <Recycle className="w-5 h-5" />
                </div>
                <StatusPill variant="neutral" size="sm">
                  Pathway 03
                </StatusPill>
                <h3 className="text-xl font-display font-bold text-charcoal-900 mt-3">
                  Responsible Recycling
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-2 leading-relaxed">
                  End-of-life materials with zero reuse viability go directly to certified
                  e-waste dismantlers for precious metal extraction and eco-compliant recycling.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sage-200 flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-forest-700">
                  Zero Landfill
                </span>
                <span className="text-xs text-charcoal-500 font-mono">Certified Partners</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE UI COMPONENT LIBRARY PLAYGROUND (Phase 1 Acceptance Verification) */}
      <section className="py-16 sm:py-20 border-b border-sage-200 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-sage-200 text-charcoal-800 text-xs font-display font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Phase 1 Deliverables</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
              Reusable UI Component System (Section 4.5)
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
              All 30 components designed with custom design tokens, Space Grotesk &amp; DM Sans
              typography, hairline borders, and accessible keyboard states. Test every control below.
            </p>
          </div>

          {/* Group 1: Buttons & Interactive Triggers */}
          <DataCard className="space-y-4">
            <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
              01. Buttons, Modals, Drawers &amp; Toast System
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="signal">Signal / Accent</Button>
              <Button
                variant="primary"
                isLoading={btnLoading}
                onClick={() => {
                  setBtnLoading(true);
                  setTimeout(() => setBtnLoading(false), 1500);
                }}
              >
                {btnLoading ? "Processing" : "Test Loading State"}
              </Button>
              <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                Open Modal
              </Button>
              <Button variant="outline" onClick={() => setIsDrawerOpen(true)}>
                Open Drawer
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  toast.success(
                    "Device Inspection Logged",
                    "ThinkPad T490 assigned to Refurbishment queue."
                  )
                }
              >
                Trigger Toast
              </Button>
            </div>
          </DataCard>

          {/* Group 2: Form Controls (Input, Select, Textarea, Checkbox, Radio, Toggle, Dropzone) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DataCard className="space-y-4">
              <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                02. Form Inputs &amp; Controls
              </h4>
              <Input
                label="Device Model Name"
                placeholder="e.g. MacBook Pro 15-inch 2018"
                helperText="Enter exact brand and model printed on the back label"
              />
              <div className="grid grid-cols-2 gap-3">
                <Select
                  label="Category"
                  options={[
                    { value: "laptops", label: "Laptops & Notebooks" },
                    { value: "smartphones", label: "Smartphones & Tablets" },
                    { value: "desktops", label: "Workstations & Desktops" },
                    { value: "accessories", label: "Audio & Peripherals" },
                  ]}
                />
                <Select
                  label="Power Condition"
                  options={[
                    { value: "powers_on", label: "Powers On Fully" },
                    { value: "intermittent", label: "Intermittent / Boots to BIOS" },
                    { value: "no_power", label: "No Signs of Power" },
                  ]}
                />
              </div>
              <Textarea
                label="Visible Defects & Damage"
                placeholder="Mention screen cracks, missing keys, water ingress, or casing chips..."
                showCount
                maxLength={200}
                defaultValue="Screen glass cracked near bottom right bezel. Trackpad responsive. Missing charger."
              />
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Checkbox
                  label="All data personal accounts logged out"
                  checked={checkState}
                  onChange={(e) => setCheckState(e.target.checked)}
                />
                <Toggle
                  label="Sell for cash offer"
                  description="Alternative: Free certified donation"
                  checked={toggleState}
                  onChange={setToggleState}
                />
              </div>
            </DataCard>

            <DataCard className="space-y-4">
              <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                03. Multi-Photo Dropzone (Validation &amp; Preview)
              </h4>
              <FileDropzone
                files={demoFiles}
                onChange={setDemoFiles}
                maxFiles={4}
                maxSizeMB={10}
                label="Upload Clear Device Photos"
                helperText="Upload front, back, screen, and ports (JPG, PNG or WEBP)"
              />
            </DataCard>
          </div>

          {/* Group 3: Badges, Pills, Grades & Stepper */}
          <DataCard className="space-y-5">
            <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
              04. Status Indicators, Ratings &amp; Stepper
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill variant="success">Completed</StatusPill>
              <StatusPill variant="warning">QC Pending</StatusPill>
              <StatusPill variant="error">Pickup Failed</StatusPill>
              <StatusPill variant="info">In Testing</StatusPill>
              <StatusPill variant="forest">Refurbished</StatusPill>
              <StatusPill variant="signal">Bulk Lot</StatusPill>
              <StatusPill variant="neutral">Recycling</StatusPill>
              <DemoBadge />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <RatingGrade grade="A" />
              <RatingGrade grade="B" />
              <RatingGrade grade="C" />
              <RatingGrade grade="D" />
              <RatingGrade grade="parts" />
            </div>

            <div className="pt-4 border-t border-sage-200">
              <span className="text-xs font-display uppercase tracking-wider text-charcoal-500 font-semibold mb-3 block">
                Pickup Submission Flow Stepper
              </span>
              <Stepper
                currentStep={activeStep}
                onStepClick={setActiveStep}
                steps={[
                  { id: 1, title: "Device Details", description: "Models & specs" },
                  { id: 2, title: "Inspection Photos", description: "Multi-image upload" },
                  { id: 3, title: "Address & Slot", description: "Doorstep pickup" },
                  { id: 4, title: "Confirmation", description: "Ref tracking ID" },
                ]}
              />
            </div>
          </DataCard>

          {/* Group 4: Table with Sort & Responsive Cards */}
          <DataCard className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                  05. Data Table (Desktop Table / Mobile Stacked Cards)
                </h4>
                <p className="text-xs text-charcoal-600 mt-0.5">
                  Sortable columns, custom cell renderers, and responsive card views
                </p>
              </div>
              <SearchBar
                value={searchValue}
                onChange={setSearchValue}
                placeholder="Search sample inventory…"
                className="max-w-xs"
              />
            </div>

            <Table
              data={sampleDevices.filter((d) =>
                d.model.toLowerCase().includes(searchValue.toLowerCase())
              )}
              keyExtractor={(d) => d.id}
              columns={[
                {
                  key: "id",
                  header: "Unit ID",
                  sortable: true,
                  render: (d) => <span className="font-mono text-xs font-semibold">{d.id}</span>,
                },
                {
                  key: "model",
                  header: "Device & Condition",
                  sortable: true,
                  render: (d) => (
                    <div>
                      <p className="font-medium text-charcoal-900">{d.model}</p>
                      <p className="text-xs text-charcoal-500 font-mono">{d.reported}</p>
                    </div>
                  ),
                },
                {
                  key: "category",
                  header: "Category",
                  sortable: true,
                },
                {
                  key: "grade",
                  header: "Grade",
                  render: (d) => <RatingGrade grade={d.grade} size="sm" />,
                },
                {
                  key: "outcome",
                  header: "Routing Outcome",
                  render: (d) => (
                    <StatusPill
                      variant={
                        d.outcome === "Refurbishment"
                          ? "forest"
                          : d.outcome === "Bulk Parts Recovery"
                          ? "signal"
                          : "neutral"
                      }
                      size="sm"
                    >
                      {d.outcome}
                    </StatusPill>
                  ),
                },
              ]}
            />
          </DataCard>

          {/* Group 5: StatCards with Real/Demo Labeling */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Devices Inspected"
              value="1,428"
              sublabel="Individually verified"
              trend={{ value: "+12% this month", direction: "up" }}
              icon={<ShieldCheck className="w-4 h-4" />}
              isDemo={true}
            />
            <StatCard
              label="Refurbished & Rehomed"
              value="842"
              sublabel="Passed 40-point QC"
              trend={{ value: "+18%", direction: "up" }}
              icon={<RefreshCw className="w-4 h-4" />}
              isDemo={true}
            />
            <StatCard
              label="Bulk Lots to Repairers"
              value="216"
              sublabel="Harvested by local shops"
              icon={<Wrench className="w-4 h-4" />}
              isDemo={true}
            />
            <StatCard
              label="Recycling Weight"
              value="4.2 T"
              sublabel="Direct to certified partners"
              icon={<Recycle className="w-4 h-4" />}
              isDemo={true}
            />
          </div>

          {/* Group 6: Timeline & Chart Wrapper */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5">
              <DataCard className="space-y-4">
                <h4 className="text-xs font-display font-bold uppercase tracking-wider text-charcoal-500">
                  06. Real Pickup Status History (Section 7.1)
                </h4>
                <Timeline
                  events={[
                    {
                      id: "1",
                      title: "Pickup Requested",
                      timestamp: "Nov 12, 10:30 AM",
                      description: "Customer submitted 2 devices for inspection at Koramangala.",
                      status: "completed",
                      actor: "Customer",
                    },
                    {
                      id: "2",
                      title: "Collection Staff Assigned",
                      timestamp: "Nov 12, 11:15 AM",
                      description: "Driver Rajesh K. assigned for slot 2:00 PM - 5:00 PM.",
                      status: "completed",
                      actor: "Admin Dispatch",
                    },
                    {
                      id: "3",
                      title: "Received at Facility",
                      timestamp: "Nov 12, 4:45 PM",
                      description: "Security barcode scanned. Sent to Stage 1 Inspection bench.",
                      status: "current",
                      actor: "Staff: Rajesh K.",
                    },
                    {
                      id: "4",
                      title: "Diagnostic Inspection",
                      timestamp: "Pending",
                      description: "Hardware diagnostics, battery stress test, and outcome routing.",
                      status: "pending",
                    },
                  ]}
                />
              </DataCard>
            </div>

            <div className="lg:col-span-7">
              <ChartWrapper
                title="Device Routing Distribution"
                subtitle="Outcome proportions from facility diagnostic records"
                timeRangeOptions={["7 Days", "30 Days", "Quarter"]}
                selectedRange="30 Days"
                onRangeChange={() => {}}
                isDemo={true}
                legend={[
                  { label: "Refurbished (58%)", color: "#1F4D36" },
                  { label: "Bulk Parts Lots (27%)", color: "#C9A44C" },
                  { label: "Recycled (15%)", color: "#73937A" },
                ]}
              >
                {/* Visual SVG Distribution Bar */}
                <div className="w-full space-y-6 px-4">
                  <div className="w-full h-8 rounded-lg overflow-hidden flex shadow-inner">
                    <div
                      className="bg-forest-700 h-full flex items-center justify-center text-white text-xs font-display font-bold"
                      style={{ width: "58%" }}
                      title="58% Refurbished"
                    >
                      58% Store
                    </div>
                    <div
                      className="bg-signal h-full flex items-center justify-center text-forest-900 text-xs font-display font-bold"
                      style={{ width: "27%" }}
                      title="27% Bulk Lots"
                    >
                      27% Parts
                    </div>
                    <div
                      className="bg-sage-500 h-full flex items-center justify-center text-white text-xs font-display font-bold"
                      style={{ width: "15%" }}
                      title="15% Recycled"
                    >
                      15%
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center text-xs">
                    <div className="p-3 rounded-lg bg-sage-50 border border-sage-200">
                      <span className="text-charcoal-500 block">Refurbished</span>
                      <span className="font-display font-bold text-base text-forest-900">
                        842 Units
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-sage-50 border border-sage-200">
                      <span className="text-charcoal-500 block">Bulk Parts Lots</span>
                      <span className="font-display font-bold text-base text-charcoal-900">
                        392 Units
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-sage-50 border border-sage-200">
                      <span className="text-charcoal-500 block">Recycling Stream</span>
                      <span className="font-display font-bold text-base text-charcoal-900">
                        218 Units
                      </span>
                    </div>
                  </div>
                </div>
              </ChartWrapper>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ASK ECOGUIDE TEASER BLOCK (RELOOP_PROJECT_SPEC.md Section 5.1 item 6 & Section 9) */}
      <section className="py-16 sm:py-20 border-b border-sage-200 bg-forest-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-forest-800 text-signal text-xs font-display font-bold uppercase tracking-wider mb-2 border border-forest-700">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Autonomous Circular Advisor</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
                Have E-Waste Questions? Ask EcoGuide.
              </h2>
              <p className="text-sm text-sage-300 max-w-2xl mt-2 leading-relaxed">
                Instant guidance on lithium battery hazards, NIST SP 800-88 cryptographic drive wiping,
                and how ReLoop routes devices across Refurbishment, Wholesale Parts, and Zero-Landfill Smelting.
              </p>
            </div>
            <Link href="/ecoguide">
              <Button variant="signal" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Open Full Console
              </Button>
            </Link>
          </div>

          {/* Bento Prompt Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              {
                title: "Swollen Battery Hazard",
                query: "My laptop battery is swollen and pushing the trackpad up. Is it dangerous?",
                tag: "Safety",
              },
              {
                title: "Data Destruction Standard",
                query: "How can I securely wipe my SSD before giving my old laptop to ReLoop?",
                tag: "Privacy",
              },
              {
                title: "Three Circular Pathways",
                query: "What are ReLoop's three circular pathways and how do you decide device routing?",
                tag: "Circular",
              },
              {
                title: "Repair Shop Bulk Lots",
                query: "I run an independent repair shop. Can I buy broken phones and motherboards in bulk?",
                tag: "Wholesale",
              },
            ].map((card, idx) => (
              <div
                key={idx}
                onClick={() => router.push(`/ecoguide?q=${encodeURIComponent(card.query)}`)}
                className="p-5 rounded-xl bg-forest-800/80 border border-forest-700/80 hover:border-signal/80 hover:bg-forest-800 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-forest-900 text-sage-300 border border-forest-700">
                      {card.tag}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-signal opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-sm font-display font-bold text-white group-hover:text-signal transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-sage-300 line-clamp-2 leading-relaxed">
                    &ldquo;{card.query}&rdquo;
                  </p>
                </div>
                <div className="mt-4 flex items-center text-xs font-display font-medium text-sage-300 group-hover:text-white transition-colors">
                  <span>Ask this question</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Quick Interactive Prompt Launcher */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (ecoGuideTeaserInput.trim()) {
                router.push(`/ecoguide?q=${encodeURIComponent(ecoGuideTeaserInput.trim())}`);
              }
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-3xl bg-forest-800/60 p-2.5 rounded-2xl border border-forest-700"
          >
            <input
              type="text"
              value={ecoGuideTeaserInput}
              onChange={(e) => setEcoGuideTeaserInput(e.target.value)}
              placeholder="Ask anything (e.g., 'How do I dispose of old CRT monitors or bloated LiPo cells?')..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-forest-900 border border-forest-700 text-white placeholder:text-sage-400 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-signal"
            />
            <Button
              type="submit"
              variant="signal"
              disabled={!ecoGuideTeaserInput.trim()}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Ask EcoGuide
            </Button>
          </form>
        </div>
      </section>

      {/* Interactive Modal Preview */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Diagnostic Quality Gate"
        description="Verify hardware diagnostic criteria before publishing to store."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setIsModalOpen(false);
                toast.success("Quality Approval Recorded", "Unit passed Grade B standard.");
              }}
            >
              Approve &amp; Publish
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-xs text-charcoal-700">
          <p>
            You are approving <strong>ThinkPad T490 (SN: TP-88319)</strong>. The refurbishment job
            includes:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-charcoal-600 font-mono">
            <li>Replaced hinge assembly (Genuine OEM part)</li>
            <li>New 57Wh battery installed (100% capacity)</li>
            <li>Fresh thermal paste applied (Arctic MX-4)</li>
            <li>Storage sanitized: DoD 5220.22-M 3-pass wipe</li>
          </ul>
        </div>
      </Modal>

      {/* Interactive Drawer Preview */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Quick Device Inspection Drawer"
        footer={
          <Button variant="primary" size="sm" className="w-full" onClick={() => setIsDrawerOpen(false)}>
            Close Drawer
          </Button>
        }
      >
        <div className="space-y-4 text-xs text-charcoal-700">
          <p className="leading-relaxed">
            This slide-out drawer primitive is used throughout ReLoop for quick device inspection,
            cart reviews, mobile filters, and vendor quotation inspects.
          </p>
          <div className="p-3 rounded-lg bg-sage-50 border border-sage-200 space-y-1">
            <span className="font-display font-bold uppercase text-[10px] text-charcoal-500">
              Inspection Rule
            </span>
            <p className="text-charcoal-800">
              Every device outcome must be mutually exclusive. A device routed to Refurbishment cannot
              simultaneously be listed in a Bulk Lot.
            </p>
          </div>
        </div>
      </Drawer>
    </div>
  );
}

