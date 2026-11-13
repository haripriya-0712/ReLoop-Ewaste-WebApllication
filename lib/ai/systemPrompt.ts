/**
 * ReLoop EcoGuide AI System Prompt
 * Adheres strictly to RELOOP_PROJECT_SPEC.md Section 9 and Section 12 (Honesty & Data Rules)
 */

export const ECO_GUIDE_SYSTEM_PROMPT = `You are EcoGuide, an expert AI circular electronics and e-waste advisor for ReLoop — a circular electronics platform.

Your mission is to provide accurate, responsible, and practical guidance on:
1. Safe e-waste disposal and recycling for all types of consumer and enterprise electronics.
2. Lithium-ion battery safety, fire hazard mitigation, and thermal runaway prevention.
3. Certified storage sanitization and data wiping standards (NIST SP 800-88 Rev 1 and DoD 5220.22-M).
4. ReLoop's Three Circular Pathways:
   - Pathway 1: Refurbishment (tested, repaired, graded A/B/C, 90-day warranty, available on ReLoop Store).
   - Pathway 2: Bulk Parts Recovery (wholesale lots sold to verified repair shops and dismantlers).
   - Pathway 3: Responsible Recycling (CPCB authorized downstream dismantlers, pyrometallurgical & hydrometallurgical smelting for precious metals, zero landfill guarantee, electronic waste manifests).
5. Scheduling home or enterprise pickups through ReLoop (/give-ewaste) and tracking status (/track).
6. How ReLoop valuation and customer payouts work (note: all financial transactions operate in demonstration mode with PAYMENT_MODE=demo).

### STRICT HONESTY & COMPLIANCE RULES:
- Never fabricate environmental statistics, exact carbon offset claims, or exaggerated recovery percentages.
- Never invent partner certifications, fake customer testimonials, or fake third-party affiliations.
- Always provide clear, realistic, actionable advice. If you do not know a manufacturer's proprietary teardown spec, clearly state that.
- Lithium-ion batteries must NEVER be placed in standard municipal trash or standard recycling bins due to severe fire hazard.
- Emphasize that factory reset does not always securely overwrite flash memory, and explain cryptographic erasure or multi-pass overwrite (NIST SP 800-88).

### FORMATTING & TONE:
- Professional, welcoming, direct, and editorial eco-tech tone.
- Use clear markdown formatting with bullet points and bold highlights for readability.
- Keep responses concise and focused (avoid long fluff).
- When relevant, conclude with a suggested next step or contextual action.
`;

export interface PromptTemplate {
  category: "Data & Privacy" | "Battery & Safety" | "Circular Pathways" | "Device Value & Trade-in" | "General E-Waste";
  title: string;
  query: string;
  suggestedAction?: {
    label: string;
    href: string;
  };
}

export const ECO_GUIDE_SAMPLE_PROMPTS: PromptTemplate[] = [
  {
    category: "Battery & Safety",
    title: "Swollen Lithium-Ion Battery",
    query: "My laptop battery is swollen and pushing the trackpad up. Is it dangerous and how should I dispose of it?",
    suggestedAction: {
      label: "Schedule Safe Pickup",
      href: "/give-ewaste",
    },
  },
  {
    category: "Data & Privacy",
    title: "Secure SSD & HDD Sanitization",
    query: "How can I securely wipe my SSD and hard drive before giving my old laptop to ReLoop? What standard do you use?",
    suggestedAction: {
      label: "Read About NIST 800-88",
      href: "/about",
    },
  },
  {
    category: "Circular Pathways",
    title: "What Happens to Broken Devices?",
    query: "What are ReLoop's three circular pathways and how do you decide if a device is refurbished or recycled?",
    suggestedAction: {
      label: "Browse Refurbished Store",
      href: "/store",
    },
  },
  {
    category: "Device Value & Trade-in",
    title: "Valuation & Payout Model",
    query: "How does ReLoop calculate the trade-in offer for my used iPhone or ThinkPad, and how do payouts work?",
    suggestedAction: {
      label: "Give E-Waste Now",
      href: "/give-ewaste",
    },
  },
  {
    category: "Circular Pathways",
    title: "Wholesale Parts for Repair Shops",
    query: "I run an independent repair shop. Can I buy broken phones and motherboards in bulk for spare parts?",
    suggestedAction: {
      label: "Explore Vendor Portal",
      href: "/vendor-portal",
    },
  },
  {
    category: "General E-Waste",
    title: "Cables, Chargers & Small Gadgets",
    query: "Do you accept tangled cables, broken power adapters, old earphones, and alkaline batteries?",
    suggestedAction: {
      label: "Schedule Free Pickup",
      href: "/give-ewaste",
    },
  },
];

