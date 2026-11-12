"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Send } from "lucide-react";
import { Button, Input, Textarea, useToast } from "@/components/ui";

export default function ContactPage() {
  const toast = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success(
        "Message Received",
        "A circular operations specialist will respond within 24 hours."
      );
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="flex items-center justify-between border-b border-sage-200 pb-6">
        <div>
          <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 mt-1">
            Contact ReLoop
          </h1>
          <p className="text-sm text-charcoal-600 mt-1 max-w-xl">
            Inquiries regarding bulk commercial disposal, vendor partnerships, or pickup assistance.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Overview
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6 text-xs sm:text-sm text-charcoal-600">
          <div className="p-6 rounded-xl border border-sage-200 bg-white space-y-4">
            <h3 className="font-display font-bold text-base text-charcoal-900">
              Operations Center
            </h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-forest-700 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-charcoal-900">ReLoop Diagnostic Facility</p>
                <p>Plot 48, Electronic City Phase 1</p>
                <p>Bengaluru, Karnataka 560100</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-sage-100">
              <Mail className="w-4 h-4 text-forest-700 flex-shrink-0" />
              <span>operations@reloop-electronics.org</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 rounded-xl border border-sage-200 bg-white space-y-4"
          >
            <h3 className="font-display font-bold text-base text-charcoal-900 mb-2">
              Send a Direct Message
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Your Full Name" placeholder="e.g. Priya Sharma" required />
              <Input label="Email Address" type="email" placeholder="priya@example.com" required />
            </div>
            <Input label="Subject / Topic" placeholder="e.g. Bulk laptop disposal for office upgrade" required />
            <Textarea
              label="Message"
              placeholder="Provide details about the devices or query..."
              rows={4}
              required
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              rightIcon={<Send className="w-4 h-4" />}
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

