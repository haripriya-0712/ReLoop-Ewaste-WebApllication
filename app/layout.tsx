import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "ReLoop — E-Waste Renewed. Resources Reimagined.",
  description:
    "A circular electronics platform. We collect unwanted devices, inspect every item individually, and route each into Refurbishment, Bulk Parts Recovery, or Responsible Recycling.",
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
