/**
 * ReLoop EcoGuide AI Provider Wrapper
 * Handles server-side LLM calls (Gemini, OpenAI) with streaming response,
 * and includes a comprehensive, authoritative circular electronics intelligence engine
 * with multi-intent classification, detailed procedural guidance, and contextual CTAs.
 */

import { ECO_GUIDE_SYSTEM_PROMPT } from "./systemPrompt";

export interface ChatMessagePayload {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface StreamResponseResult {
  stream: ReadableStream<Uint8Array>;
  suggestedAction?: {
    label: string;
    href: string;
    icon?: string;
  } | null;
}

interface IntentResponse {
  markdown: string;
  action?: { label: string; href: string };
}

/**
 * Comprehensive Circular Knowledge Intelligence Engine
 * Evaluates semantic keywords and intent across 19 categories
 */
function getSimulatedEcoGuideResponse(userQuery: string): IntentResponse {
  const q = userQuery.toLowerCase().trim();

  // 1. BATTERY SAFETY & HAZARDS (High Priority Safety Check)
  if (
    q.includes("swollen") ||
    q.includes("bulging") ||
    q.includes("puffy") ||
    q.includes("puff") ||
    q.includes("battery fire") ||
    q.includes("battery smoke") ||
    q.includes("thermal runaway") ||
    q.includes("leaking battery") ||
    (q.includes("battery") && (q.includes("danger") || q.includes("hazard") || q.includes("safe") || q.includes("hot")))
  ) {
    return {
      markdown: `### ⚠️ Lithium-Ion Battery Hazard Protocol

A swollen or bulging battery indicates **internal gas generation from electrolyte decomposition or short-circuiting**. This is an urgent fire and toxic vapor hazard.

#### Critical Immediate Safety Steps:
1. **Power Off & Disconnect:** Immediately disconnect AC adapters and charging cables. Do **not** attempt to turn on or recharge the unit.
2. **Do NOT Puncture or Compress:** Never apply force or attempt to pry a glued battery with metallic tools. Puncturing the outer polymer pouch can trigger instant thermal runaway (reaching temperatures above 600°C).
3. **Isolate Safely:** Place the device inside a rigid metal container or bucket lined with dry sand, cat litter, or a fireproof LiPo safety bag. Keep away from curtains, paper, and carpets.
4. **Insulate Contact Pins:** If the battery is removable, cover all exposed metal terminals with non-conductive electrical tape.
5. **Never Municipal Trash:** Lithium-ion cells are the leading cause of waste truck and landfill fires.

ReLoop collection specialists carry fire-retardant containment kits. Request a hazardous battery pickup and our team will safely retrieve and neutralize the cell.`,
      action: {
        label: "Schedule Hazmat Battery Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 2. PICKUP SCHEDULING & HOW TO GIVE (Core Customer Workflow)
  if (
    q.includes("schedule") ||
    q.includes("pickup") ||
    q.includes("pick up") ||
    q.includes("book") ||
    q.includes("doorstep") ||
    q.includes("collect") ||
    q.includes("how to give") ||
    q.includes("give e-waste") ||
    q.includes("handover") ||
    q.includes("request collection") ||
    q.includes("come to my home") ||
    q.includes("come home") ||
    q.includes("at home")
  ) {
    return {
      markdown: `### 📦 Scheduling Your Doorstep E-Waste Pickup

ReLoop makes disposing of unwanted electronics simple, safe, and completely transparent with free doorstep collection.

#### How Doorstep Pickup Works:
1. **Step 1 — Register Your Devices:** Visit our [Give E-Waste Portal](/give-ewaste) and list your items (category, brand, model, age, power status). You can upload photos for diagnostic pre-assessment.
2. **Step 2 — Choose Date & Slot:** Enter your address and choose a convenient morning (9 AM–1 PM) or afternoon (2 PM–6 PM) collection window.
3. **Step 3 — Doorstep Handover:** A uniformed ReLoop fleet courier arrives, inspects your items, scans them into tamper-evident custody barcode bags, and gives you a digital receipt.
4. **Step 4 — Facility Diagnostics:** The item travels to our regional hub where technicians run multi-point hardware tests and assign an outcome.

Doorstep pickup is **100% free** for all residential households, and you can track every stage live on our tracking portal.`,
      action: {
        label: "Schedule Doorstep Pickup Now",
        href: "/give-ewaste",
      },
    };
  }

  // 3. PRICING, FEES & "IS IT FREE?"
  if (
    q.includes("free") ||
    q.includes("cost") ||
    q.includes("charge") ||
    q.includes("fee") ||
    q.includes("pay to give") ||
    q.includes("pricing") ||
    q.includes("how much to dispose")
  ) {
    return {
      markdown: `### 💰 Transparent Pricing: Free Collection & Customer Payouts

- **Residential Doorstep Pickup is 100% FREE:** We never charge homeowners or consumers for scheduling a pickup, collecting hardware, or handling recycling.
- **You Can Get Paid for Working Devices:** If your old laptop, smartphone, or tablet has functional logic boards or refurbishable components, ReLoop’s algorithmic benchmark calculates a **cash trade-in valuation**. Once inspected and approved, payment is transferred directly to your bank account!
- **Zero Hidden Charges:** Certified data sanitization (NIST SP 800-88 purge) and safe battery decommissioning are included at no extra cost.
- **Enterprise Decommissioning:** Large corporate office cleanouts requiring dedicated logistics freight or custom CPCB manifest filings follow straightforward B2B logistics agreements.`,
      action: {
        label: "Schedule Free Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 4. LIVE CUSTODY TRACKING
  if (
    q.includes("track") ||
    q.includes("tracking") ||
    q.includes("status") ||
    q.includes("where is my") ||
    q.includes("order status") ||
    q.includes("driver location") ||
    q.includes("courier") ||
    q.includes("pickup id")
  ) {
    return {
      markdown: `### 🔍 Real-Time Custody Tracking

ReLoop maintains a cryptographic chain-of-custody ledger for every single device collected.

#### Track Your Item Across 5 Milestones:
1. **Request Submitted:** Pickup scheduled and logged in our system.
2. **Staff Dispatched:** Fleet collection courier is en route to your doorstep.
3. **Custody Handover:** Tamper-evident barcode bag sealed and custody logged.
4. **Hub Arrival:** Safely received at our regional diagnostic facility.
5. **Diagnostic Bench Completed:** Tested for screen, battery, power rails, and routed to Refurbishment, Wholesale, or Smelting.

To check your current status, enter your **Pickup ID** (e.g. \`REL-774921\`) or registered mobile number on our live tracking page.`,
      action: {
        label: "Open Live Tracking Console",
        href: "/track",
      },
    };
  }

  // 5. DATA WIPING & STORAGE SANITIZATION (NIST SP 800-88)
  if (
    q.includes("wipe") ||
    q.includes("data") ||
    q.includes("ssd") ||
    q.includes("hard drive") ||
    q.includes("hdd") ||
    q.includes("privacy") ||
    q.includes("format") ||
    q.includes("erase") ||
    q.includes("nist") ||
    q.includes("dod") ||
    q.includes("sanitiz") ||
    q.includes("personal info") ||
    q.includes("delete files")
  ) {
    return {
      markdown: `### 🔒 Certified Data Sanitization & Cryptographic Hygiene

Your data privacy is guaranteed through military and industry standard sanitization protocols.

#### Recommended Pre-Handover Actions:
1. **Unlink Cloud Accounts:** Sign out of Apple ID / iCloud, Google Accounts, and Microsoft accounts. Disable "Find My" locks.
2. **Enable Encryption First:** If your device uses BitLocker (Windows) or FileVault (macOS), performing a reset permanently destroys the encryption key (Cryptographic Erase).
3. **Factory Reset:** Run your OS factory restore with all user data removed.

#### ReLoop Laboratory Standards:
- **NIST SP 800-88 Rev. 1 (Purge / Clear):** Low-level hardware ATA Secure Erase or NVMe sanitize commands for SSDs and eMMC chips.
- **DoD 5220.22-M 3-Pass Overwrite:** Multi-pass overwriting (zeroes, ones, random characters) for mechanical hard disk drives.
- **Physical Particle Shredding:** Drives that fail read/write integrity or cannot be wiped cryptographically are shredded down to **≤ 2mm particles** at our certified smelter partner.`,
      action: {
        label: "Book Pickup With Data Wiping",
        href: "/give-ewaste",
      },
    };
  }

  // 6. VALUATION, OFFERS & TRADE-IN PAYOUTS
  if (
    q.includes("valuation") ||
    q.includes("value") ||
    q.includes("payout") ||
    q.includes("offer") ||
    q.includes("money") ||
    q.includes("how much will i get") ||
    q.includes("sell") ||
    q.includes("worth") ||
    q.includes("cash") ||
    q.includes("trade-in") ||
    q.includes("trade in")
  ) {
    return {
      markdown: `### 💡 Device Valuation & Trade-In Payouts

ReLoop calculates valuation offers based on diagnostic health, component salvage yield, and current circular market demand.

#### Factors Determining Your Payout:
- **Processing Tier:** CPU / SoC generation, RAM capacity, and storage specification.
- **Battery Health:** Percentage of original charge capacity retained.
- **Cosmetic Condition:** Screen scratches, casing dents, and keyboard wear.
- **Diagnostic Score (0–100):** Hardware bench inspection results testing motherboard circuits, WiFi, display backlight, and power ICs.

#### Payout Disbursement:
- Once our technician finalizes the diagnostic evaluation, an official valuation offer appears in your **Customer Dashboard**.
- Once accepted, funds are transferred via IMPS/NEFT with a verified UTR reference number.
*(Note: As ReLoop runs in demonstration mode, all transactions operate under \`PAYMENT_MODE=demo\` without moving real fiat currency).*`,
      action: {
        label: "Get Instant Valuation",
        href: "/give-ewaste",
      },
    };
  }

  // 7. NON-FUNCTIONAL / DEAD / BROKEN DEVICES
  if (
    q.includes("dead") ||
    q.includes("broken") ||
    q.includes("not turning on") ||
    q.includes("wont turn on") ||
    q.includes("won't turn on") ||
    q.includes("cracked screen") ||
    q.includes("water damage") ||
    q.includes("spilled") ||
    q.includes("damaged") ||
    q.includes("shattered") ||
    q.includes("no display") ||
    q.includes("does not work")
  ) {
    return {
      markdown: `### ⚡ Broken, Dead & Non-Booting Devices

**Yes, ReLoop accepts non-working and completely dead electronics!** Even if a device will not power on, it has valuable circular potential.

#### What Happens to Non-Functional Hardware:
1. **Subcomponent Harvesting (Bulk Lots):** Intact subassemblies like camera sensors, trackpads, keyboards, heatsinks, speaker modules, and enclosure plastics are salvaged for independent repair shops on our [Vendor Portal](/vendor-portal).
2. **Precious Metal Smelting:** Compromised PCBs and motherboards are sent to CPCB-authorized smelters to reclaim gold contact plating, pure copper traces, silver, and palladium.
3. **Hazard Neutralization:** Batteries and toxic heavy metals (lead solder, mercury backlights) are safely prevented from contaminating groundwater in municipal dumps.

Dead devices are still collected for free at your doorstep!`,
      action: {
        label: "Schedule Broken Device Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 8. SMARTPHONES & TABLETS
  if (
    q.includes("phone") ||
    q.includes("iphone") ||
    q.includes("android") ||
    q.includes("samsung") ||
    q.includes("smartphone") ||
    q.includes("ipad") ||
    q.includes("tablet") ||
    q.includes("mobile") ||
    q.includes("pixel") ||
    q.includes("oneplus")
  ) {
    return {
      markdown: `### 📱 Smartphones & Tablets: Decommissioning & Value

ReLoop collects all brands of mobile devices, including Apple iPhones, Samsung Galaxy, Google Pixel, OnePlus, iPads, and Android tablets.

#### Pre-Handover Checklist for Phones:
- **Remove Accounts:** Sign out of iCloud or Google Account. Turn off "Find My iPhone" or device theft protection locks.
- **Remove SIM & MicroSD Cards:** Remember to eject your SIM tray and take out external memory cards.
- **Perform Factory Reset:** If the screen is functional, execute a full device restore. If the screen is dead, our lab performs cryptographic board-level sanitization or chip shredding.

Functional phones with minor wear are refurbished for our consumer store with 90-day warranty. Units with cracked motherboards are harvested for spare parts or recycled.`,
      action: {
        label: "Give Old Phone or Tablet",
        href: "/give-ewaste",
      },
    };
  }

  // 9. LAPTOPS & COMPUTERS
  if (
    q.includes("laptop") ||
    q.includes("macbook") ||
    q.includes("thinkpad") ||
    q.includes("dell") ||
    q.includes("hp") ||
    q.includes("computer") ||
    q.includes("pc") ||
    q.includes("desktop") ||
    q.includes("notebook") ||
    q.includes("chromebook")
  ) {
    return {
      markdown: `### 💻 Laptops & Desktop Computers

We accept all personal and business laptops (MacBook Pro/Air, Lenovo ThinkPad, Dell Latitude/XPS, HP EliteBook, custom PC rigs, and servers).

#### Diagnostic Testing Protocol:
- **Motherboard Power Rails:** Checked for short-circuits, voltage stability, and charging IC integrity.
- **Battery Cycle Retention:** We measure actual milliamp-hour capacity vs design capacity.
- **Storage Sanitization:** Drives are sanitized per NIST SP 800-88 Purge standards.
- **Thermal Performance:** Cleaned, fans lubricated, and fresh Arctic MX-4 thermal paste applied.

Refurbished laptops are graded (Grade A/B/C) and sold on the [ReLoop Store](/store) with a 90-day warranty.`,
      action: {
        label: "Schedule Laptop Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 10. DISPLAYS, MONITORS & TELEVISIONS
  if (
    q.includes("monitor") ||
    q.includes("display") ||
    q.includes("tv") ||
    q.includes("television") ||
    q.includes("screen") ||
    q.includes("crt") ||
    q.includes("lcd") ||
    q.includes("led") ||
    q.includes("oled")
  ) {
    return {
      markdown: `### 🖥️ Monitors, TVs & Display Panels

ReLoop collects LCD, LED, OLED monitors, televisions, and legacy CRT displays.

#### Important Display Disposal Guidelines:
- **Do Not Dismantle CRT Monitors:** Cathode-ray tube displays contain hazardous leaded glass (up to 2 kg of lead per unit) and vacuum tubes under high pressure. Never attempt to smash or dismantle a CRT at home.
- **Mercury Backlight Handling:** Older LCD monitors utilize cold cathode fluorescent lamps (CCFLs) that contain vaporized mercury. We de-manufacture these in negative-pressure filtration chambers.
- **Zero Landfill Guarantee:** Plastic bezels are granulated, copper deflection yokes are recycled, and clean glass is melted for industrial reuse.`,
      action: {
        label: "Schedule Monitor / TV Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 11. CABLES, CHARGERS & ACCESSORIES
  if (
    q.includes("cable") ||
    q.includes("charger") ||
    q.includes("wire") ||
    q.includes("cord") ||
    q.includes("adapter") ||
    q.includes("earphone") ||
    q.includes("headphone") ||
    q.includes("mouse") ||
    q.includes("keyboard") ||
    q.includes("peripheral")
  ) {
    return {
      markdown: `### 🔌 Cables, Chargers & Small Peripherals

Yes! Tangled cords, broken wall chargers, mice, keyboards, and headphones are enthusiastically collected by ReLoop.

#### Material Recovery from Accessories:
- **Electrolytic Copper:** High-purity copper core is stripped and remelted for electrical wiring.
- **PVC & TPE Jacketing:** Polymer insulation is shredded and repurposed for industrial flooring.
- **Rare Earth Magnets:** Neodymium magnets are extracted from headphone transducers and speakers.
- **Gold Contact Pins:** Audio jacks, USB pins, and HDMI connectors are chemically stripped for gold and nickel.

Bundle cords with twist ties or rubber bands and include them under "Accessories" when booking your free pickup.`,
      action: {
        label: "Add Cables to a Free Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 12. THREE CIRCULAR PATHWAYS EXPLAINED
  if (
    q.includes("pathway") ||
    q.includes("pathways") ||
    q.includes("circular") ||
    q.includes("where does it go") ||
    q.includes("how does reloop work") ||
    q.includes("what happens to my device") ||
    q.includes("three pathways") ||
    q.includes("recycle or refurbish")
  ) {
    return {
      markdown: `### 🔄 ReLoop's Three Circular Pathways

ReLoop rejects the conventional model of shredding all electronics indiscriminately. We inspect every device individually and route it into one of **three mutually exclusive circular pathways**:

1. **Pathway 1: Certified Refurbishment (Highest Value)**
   - Devices with functional motherboards and repairable faults (e.g. cracked cover glass, degraded battery).
   - Thoroughly serviced, repasted, graded (Grade A, B, or C), and backed by a **90-Day Hardware Warranty**.
   - Sold to consumers on the [ReLoop Refurbished Store](/store) to extend product life.

2. **Pathway 2: Bulk Parts Recovery (Wholesale Repair Lots)**
   - Units beyond consumer refurbishment that have functional subcomponents (camera modules, display panels, charging ports).
   - Sold in verified wholesale lots to independent repair shops on our [Vendor Portal](/vendor-portal).

3. **Pathway 3: Responsible Recycling (Zero Landfill)**
   - Obsolete, burnt, or physically compromised hardware.
   - De-manufactured into pure material streams (copper, gold, aluminum, engineering plastics) and smelted with CPCB-authorized partners with certified manifests.`,
      action: {
        label: "Explore Refurbished Store",
        href: "/store",
      },
    };
  }

  // 13. REFURBISHED STORE, WARRANTY & CONDITION GRADES
  if (
    q.includes("store") ||
    q.includes("buy") ||
    q.includes("refurbished") ||
    q.includes("warranty") ||
    q.includes("grade a") ||
    q.includes("grade b") ||
    q.includes("grade c") ||
    q.includes("return") ||
    q.includes("guarantee") ||
    q.includes("quality check")
  ) {
    return {
      markdown: `### 🛍️ ReLoop Refurbished Store & 90-Day Warranty

Every device in the [ReLoop Store](/store) undergoes rigorous diagnostics, component refurbishment, and multi-point QC.

#### Condition Grade Standards:
- **Grade A (Pristine):** Flawless cosmetics, zero screen blemishes, 90%+ battery health, complete diagnostic pass.
- **Grade B (Very Good):** Minor micro-scratches on outer chassis, 80%+ battery health, 100% functional components.
- **Grade C (Good / Budget):** Noticeable cosmetic signs of previous use, fully tested motherboard and screen, high savings.

#### Customer Protections:
- **90-Day Hardware Warranty:** Covers motherboard, display, charging IC, and battery faults.
- **Transparent Provenance:** View the full refurbishment history (what components were replaced, thermal paste spec, wipe logs) directly on every product page.
- **7-Day Return Window:** Hassle-free returns if any defect is detected.`,
      action: {
        label: "Browse Refurbished Devices",
        href: "/store",
      },
    };
  }

  // 14. VENDOR PORTAL & REPAIR SHOPS (B2B)
  if (
    q.includes("vendor") ||
    q.includes("repair shop") ||
    q.includes("technician") ||
    q.includes("wholesale") ||
    q.includes("bulk lot") ||
    q.includes("b2b") ||
    q.includes("spare parts") ||
    q.includes("parts recovery")
  ) {
    return {
      markdown: `### 🛠️ Wholesale Bulk Lots for Repair Shops

ReLoop supplies certified technicians and independent electronics repair businesses with wholesale hardware inventory.

#### Features of the Vendor Portal:
- **Verified Business Access:** Submit your GSTIN or business credentials to unlock wholesale pricing tiers.
- **Diagnostic Transparency:** Every lot card details the exact source devices, diagnostic testing summary, and harvestable sub-assemblies.
- **7-Day Price Lock Protection:** Submitting a quotation request freezes your wholesale price for 7 days while inventory is reserved.
- **B2B Tax Invoicing:** Formal GST tax invoices with HSN code 8548 (electrical e-waste parts) are generated automatically upon purchase.`,
      action: {
        label: "Go to Vendor Portal",
        href: "/vendor-portal",
      },
    };
  }

  // 15. CORPORATE & ENTERPRISE E-WASTE (ITAD & CPCB COMPLIANCE)
  if (
    q.includes("corporate") ||
    q.includes("company") ||
    q.includes("office") ||
    q.includes("enterprise") ||
    q.includes("bulk e-waste") ||
    q.includes("itad") ||
    q.includes("asset disposition") ||
    q.includes("cpcb") ||
    q.includes("manifest") ||
    q.includes("form 6") ||
    q.includes("destruction certificate") ||
    q.includes("esg")
  ) {
    return {
      markdown: `### 🏢 Enterprise IT Asset Disposition (ITAD) & Compliance

ReLoop partners with corporations, tech offices, and educational institutions to manage bulk hardware retirement with complete legal compliance.

#### Compliance & Audit Deliverables:
- **CPCB E-Waste Rules 2022 Compliant:** Formal electronic waste manifests (Form 6) generated for all enterprise handovers.
- **Certificates of Destruction:** Serialized destruction certificates provided for ESG compliance and auditor review.
- **On-Site & Facility Data Sanitization:** Certified NIST SP 800-88 3-pass purge with tamper-evident chain-of-custody logging.
- **Mass-Balance Reporting:** Detailed yield reports quantifying copper, aluminum, and precious metal recovery percentages.`,
      action: {
        label: "Contact Corporate Solutions",
        href: "/contact",
      },
    };
  }

  // 16. LOCATIONS & DROP-OFF CENTERS
  if (
    q.includes("location") ||
    q.includes("city") ||
    q.includes("cities") ||
    q.includes("bangalore") ||
    q.includes("bengaluru") ||
    q.includes("delhi") ||
    q.includes("mumbai") ||
    q.includes("hyderabad") ||
    q.includes("pune") ||
    q.includes("address") ||
    q.includes("drop off") ||
    q.includes("center") ||
    q.includes("facility") ||
    q.includes("where are you")
  ) {
    return {
      markdown: `### 📍 Service Coverage & Facility Hubs

- **Free Doorstep Fleet:** ReLoop operates direct doorstep collection fleets across major metropolitan tech hubs including **Bengaluru, Mumbai, Delhi-NCR, Hyderabad, and Pune**.
- **No Need to Travel:** Residential customers do not need to visit a drop-off center. Book online and our uniformed staff comes right to your door with barcode custody packaging.
- **Central Diagnostic Hub:** Our primary processing and diagnostic facility is located in Bangalore (Whitefield EcoTech Park), operating Monday through Saturday (9:00 AM – 6:00 PM IST) for authorized vendor pickups and technician handovers.`,
      action: {
        label: "Book Doorstep Collection",
        href: "/give-ewaste",
      },
    };
  }

  // 17. CONTACT & CUSTOMER SUPPORT
  if (
    q.includes("contact") ||
    q.includes("support") ||
    q.includes("phone number") ||
    q.includes("email") ||
    q.includes("customer service") ||
    q.includes("help") ||
    q.includes("complaint") ||
    q.includes("reach out")
  ) {
    return {
      markdown: `### 📞 Contact ReLoop Support

We are here to assist with any questions regarding pickups, hardware diagnostics, store orders, or enterprise recycling.

- **Email Support:** \`support@reloop.org\`
- **Operational Hours:** Monday – Saturday, 9:00 AM – 6:00 PM IST
- **Direct Portal Assistance:** Fill out our inquiry form at [Contact ReLoop](/contact) and an agent will reply within 4 business hours.
- **Live Custody Tracking:** Check real-time driver dispatch and inspection results on the [Tracking Portal](/track).`,
      action: {
        label: "Go to Contact Form",
        href: "/contact",
      },
    };
  }

  // 18. GREETINGS & WHO ARE YOU
  if (
    q === "hi" ||
    q === "hello" ||
    q === "hey" ||
    q.startsWith("hi ") ||
    q.startsWith("hello ") ||
    q.startsWith("hey ") ||
    q.includes("good morning") ||
    q.includes("good afternoon") ||
    q.includes("good evening") ||
    q.includes("who are you") ||
    q.includes("what is reloop") ||
    q.includes("what can you do")
  ) {
    return {
      markdown: `### 👋 Hello! I am EcoGuide, ReLoop's Circular Advisor

I can guide you through every stage of responsible electronics management:

- **Free Doorstep Pickups:** Step-by-step guidance to schedule collection for laptops, phones, cables, and appliances at [Give E-Waste](/give-ewaste).
- **Hazard Safety:** How to safely isolate swollen lithium-ion batteries and prevent thermal runaway fires.
- **Certified Data Wiping:** Explanation of NIST SP 800-88 cryptographic sanitization standards.
- **Three Circular Pathways:** How we route devices into **Refurbishment** (with 90-day warranty), **Bulk Wholesale Lots** (for repair shops), or **Zero-Landfill Smelting**.
- **Valuation & Payouts:** How algorithmic trade-in offers are calculated and disbursed.

What electronic device or question can I help you with today?`,
      action: {
        label: "Schedule Free Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // 19. INTELLIGENT COMPOSITE FALLBACK (Matches general gadget terms)
  return {
    markdown: `### 🌿 Practical Guidance for Your E-Waste Query

Thank you for your question regarding **"${userQuery}"**. ReLoop is dedicated to ensuring zero electronics end up in municipal landfills.

#### Key Actions You Can Take:
1. **Schedule a Free Doorstep Pickup:** List your unwanted items on [Give E-Waste](/give-ewaste) and select a convenient morning or afternoon collection slot.
2. **Safe Handling Reminder:** If your device has a swollen battery, power it off immediately, isolate it in a non-combustible container, and tape metal contacts with electrical tape.
3. **Data Privacy Assurance:** All storage media is cryptographically sanitized compliant with NIST SP 800-88 standards or physically shredded.
4. **Three Circular Pathways:** Every device is tested on our diagnostic bench and routed to Refurbishment (with 90-day warranty), Bulk Parts Recovery (for repair shops), or CPCB-certified Zero-Landfill Smelting.

Would you like to schedule a pickup, check device valuation, or learn about our certified data destruction process?`,
    action: {
      label: "Schedule a Pickup",
      href: "/give-ewaste",
    },
  };
}

/**
 * Creates an authentic streaming ReadableStream from text
 * Emits chunks at realistic typing intervals (15-30ms)
 */
function createSimulatedStream(
  text: string,
  action?: { label: string; href: string }
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  // Split by small word/token chunks
  const words = text.split(/(\s+)/);
  let index = 0;

  return new ReadableStream({
    async start(controller) {
      function pushNext() {
        if (index < words.length) {
          const chunk = words[index++];
          controller.enqueue(encoder.encode(chunk));
          // Realistic jitter (15ms - 30ms)
          const delay = Math.floor(Math.random() * 15) + 15;
          setTimeout(pushNext, delay);
        } else {
          controller.close();
        }
      }
      pushNext();
    },
  });
}

/**
 * Main provider entrypoint: streams chat completion
 */
export async function streamChatCompletion(
  messages: ChatMessagePayload[]
): Promise<StreamResponseResult> {
  const provider = (process.env.LLM_PROVIDER || "gemini").toLowerCase();
  const apiKey = process.env.LLM_API_KEY || "";
  const model = process.env.LLM_MODEL || "gemini-1.5-flash";

  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")?.content || "";

  // Check if API key is a placeholder or not provided
  const isPlaceholderKey =
    !apiKey ||
    apiKey === "placeholder-key" ||
    apiKey === "your-llm-api-key" ||
    apiKey.length < 10;

  if (isPlaceholderKey) {
    const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
    const stream = createSimulatedStream(markdown, action);
    return {
      stream,
      suggestedAction: action || null,
    };
  }

  // 1. Google Gemini API implementation
  if (provider === "gemini") {
    try {
      const contents = messages
        .filter((m) => m.role !== "system")
        .map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${apiKey}`;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: ECO_GUIDE_SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 1024,
          },
        }),
      });

      if (!response.ok || !response.body) {
        console.warn(`Gemini API returned status ${response.status}. Using EcoGuide intelligence.`);
        const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
        return {
          stream: createSimulatedStream(markdown, action),
          suggestedAction: action || null,
        };
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();

      const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
          let buffer = "";
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() || "";

              for (const line of lines) {
                if (line.startsWith("data: ")) {
                  try {
                    const json = JSON.parse(line.slice(6));
                    const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (text) {
                      controller.enqueue(encoder.encode(text));
                    }
                  } catch {
                    // Ignore SSE json parse error
                  }
                }
              }
            }
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        },
      });

      const { action } = getSimulatedEcoGuideResponse(lastUserMessage);
      return { stream, suggestedAction: action || null };
    } catch (err) {
      console.warn("Error calling Gemini API:", err);
      const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
      return {
        stream: createSimulatedStream(markdown, action),
        suggestedAction: action || null,
      };
    }
  }

  // 2. OpenAI / Groq implementation
  if (provider === "openai" || provider === "groq") {
    try {
      const baseUrl =
        provider === "groq"
          ? "https://api.groq.com/openai/v1"
          : "https://api.openai.com/v1";

      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model || (provider === "groq" ? "llama-3.1-8b-instant" : "gpt-4o-mini"),
          messages: [
            { role: "system", content: ECO_GUIDE_SYSTEM_PROMPT },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
          ],
          stream: true,
          temperature: 0.2,
          max_tokens: 1024,
        }),
      });

      if (!response.ok || !response.body) {
        console.warn(`OpenAI/Groq returned status ${response.status}. Using EcoGuide intelligence.`);
        const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
        return {
          stream: createSimulatedStream(markdown, action),
          suggestedAction: action || null,
        };
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();

      const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
          let buffer = "";
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split("\n");
              buffer = lines.pop() || "";

              for (const line of lines) {
                const trimmed = line.trim();
                if (trimmed.startsWith("data: ") && trimmed !== "data: [DONE]") {
                  try {
                    const json = JSON.parse(trimmed.slice(6));
                    const delta = json.choices?.[0]?.delta?.content;
                    if (delta) {
                      controller.enqueue(encoder.encode(delta));
                    }
                  } catch {
                    // Ignore parse error
                  }
                }
              }
            }
            controller.close();
          } catch (err) {
            controller.error(err);
          }
        },
      });

      const { action } = getSimulatedEcoGuideResponse(lastUserMessage);
      return { stream, suggestedAction: action || null };
    } catch (err) {
      console.warn("Error calling OpenAI/Groq API:", err);
      const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
      return {
        stream: createSimulatedStream(markdown, action),
        suggestedAction: action || null,
      };
    }
  }

  // Fallback
  const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
  return {
    stream: createSimulatedStream(markdown, action),
    suggestedAction: action || null,
  };
}
