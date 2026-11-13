import React from "react";
import { EcoGuideFloatingWidget } from "@/components/features/chat/EcoGuideFloatingWidget";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <EcoGuideFloatingWidget />
    </>
  );
}

