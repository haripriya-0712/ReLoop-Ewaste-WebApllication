"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
            The Circular Mission
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 mt-1">
            About ReLoop
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            Building transparency and individual device accountability into electronics recovery.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Overview
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl border border-sage-200 bg-white space-y-3">
          <div className="w-8 h-8 rounded-lg bg-forest-700 text-white flex items-center justify-center font-display font-bold text-xs">
            01
          </div>
          <h3 className="font-display font-bold text-base text-charcoal-900">
            Every Device Inspected Individually
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            Unlike bulk shredders that treat obsolete electronics as scrap metal, ReLoop
            conducts comprehensive bench testing to salvage working sub-assemblies.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-sage-200 bg-white space-y-3">
          <div className="w-8 h-8 rounded-lg bg-signal text-forest-900 flex items-center justify-center font-display font-bold text-xs">
            02
          </div>
          <h3 className="font-display font-bold text-base text-charcoal-900">
            Decoupled Marketplaces
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            Consumers get guaranteed, tested refurbished hardware with warranties. Repair businesses
            get damaged wholesale lots to harvest rare legacy components.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-sage-200 bg-white space-y-3">
          <div className="w-8 h-8 rounded-lg bg-sage-300 text-forest-900 flex items-center justify-center font-display font-bold text-xs">
            03
          </div>
          <h3 className="font-display font-bold text-base text-charcoal-900">
            Zero Simulated Statistics
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
            We never invent arbitrary CO₂ numbers. Every metric displayed on our platform is
            computed from immutable inspection and recycling manifests.
          </p>
        </div>
      </div>
    </div>
  );
}

