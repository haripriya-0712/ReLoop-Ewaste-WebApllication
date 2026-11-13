import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: {
    default: "ReLoop — E-Waste Renewed. Resources Reimagined.",
    template: "%s | ReLoop Circular Electronics",
  },
  description:
    "A circular electronics platform. We collect unwanted devices, inspect every item individually, and route each into Refurbishment, Bulk Parts Recovery, or Responsible Recycling.",
  keywords: [
    "e-waste",
    "electronics recycling",
    "refurbished electronics",
    "circular economy",
    "bulk parts recovery",
    "NIST 800-88 data wiping",
    "battery disposal",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-offwhite text-charcoal-900 font-body antialiased selection:bg-forest-700 selection:text-white">
        <QueryProvider>
          <ToastProvider>{children}</ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
