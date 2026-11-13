/**
 * ReLoop EcoGuide AI Provider Wrapper
 * Handles server-side LLM calls (Gemini, OpenAI) with streaming response,
 * and includes a rich, authentic offline Circular Knowledge Streamer
 * when LLM_API_KEY is not configured or in offline demo mode.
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

// Offline high-precision knowledge generator for authentic e-waste guidance
function getSimulatedEcoGuideResponse(userQuery: string): {
  markdown: string;
  action?: { label: string; href: string };
} {
  const q = userQuery.toLowerCase();

  if (q.includes("battery") || q.includes("swollen") || q.includes("fire") || q.includes("bulging") || q.includes("puff")) {
    return {
      markdown: `### ⚠️ Lithium-Ion Battery Safety Alert

A swollen or bulging battery indicates **gas buildup caused by thermal degradation or short-circuiting**. This is an immediate fire and chemical hazard.

#### Critical Immediate Safety Steps:
1. **Power Off Immediately:** Disconnect all chargers and power cables. Do **not** attempt to charge or power on the device.
2. **Do NOT Puncture or Apply Pressure:** Never press on a swollen battery or attempt to remove it with sharp metal tools. Puncturing the outer pouch can cause explosive thermal runaway (temperatures exceeding 600°C).
3. **Isolate in a Non-Combustible Container:** Place the device inside a metal container lined with dry sand or a fireproof LiPo safety bag away from flammable materials.
4. **Tape Exposed Terminals:** If the battery is removable, cover all metal contact pins with non-conductive electrical tape.
5. **Never Put in Trash:** Placing lithium batteries in regular trash is the #1 cause of waste management vehicle fires.

ReLoop technicians are certified in hazmat battery handling. We can safely retrieve and decommission damaged cells.`,
      action: {
        label: "Schedule Hazmat Device Pickup",
        href: "/give-ewaste",
      },
    };
  }

  if (q.includes("wipe") || q.includes("data") || q.includes("ssd") || q.includes("hard drive") || q.includes("privacy") || q.includes("format") || q.includes("nist") || q.includes("dod")) {
    return {
      markdown: `### 🔒 Certified Data Sanitization & Storage Hygiene

When you turn over electronics to ReLoop, your data privacy is protected through strict cryptographic sanitization protocols.

#### Recommended Pre-Handover Steps:
1. **Unlink Accounts:** Sign out of Apple ID / iCloud, Google Accounts, Microsoft Accounts, and disable "Find My Device".
2. **Enable Device Encryption First:** If your device uses BitLocker (Windows) or FileVault (macOS), performing a reset destroys the decryption keys instantly (Cryptographic Erase).
3. **Factory Reset:** Perform the native OS factory reset with all user files erased.

#### ReLoop's Laboratory Sanitization Standards:
- **NIST SP 800-88 Rev. 1 (Purge / Clear):** For solid-state drives (NVMe/SATA SSDs) and eMMC chips, we execute low-level hardware ATA Secure Erase or NVMe Format commands.
- **DoD 5220.22-M 3-Pass Overwrite:** For magnetic rotational hard disk drives (HDDs), each sector is overwritten with zeroes, ones, and random pseudo-characters.
- **Physical Demagnetization / Shredding:** Any drive failing diagnostic health or unable to receive cryptographic wiping is physically shredded to ≤ 2mm particles at our certified facility.

Every sanitized drive receives a cryptographic sanitization log in our custody ledger.`,
      action: {
        label: "Give E-Waste With Secure Sanitization",
        href: "/give-ewaste",
      },
    };
  }

  if (q.includes("pathway") || q.includes("where") || q.includes("how it works") || q.includes("refurbish") || q.includes("smelt") || q.includes("recycle") || q.includes("broken")) {
    return {
      markdown: `### 🔄 ReLoop's Three Circular Pathways

Unlike conventional waste haulers that shred all electronics indiscriminately, ReLoop inspects every single device on our diagnostic bench and routes it into one of **three mutually exclusive circular pathways**:

1. **Pathway 1: Refurbishment (Highest Circular Value)**
   - Units with functional logic boards and minor repairable faults (e.g. cracked glass, degraded battery).
   - Upgraded, cleaned, thermal paste reapplied, graded (Grade A, B, or C), and backed by a **90-day warranty**.
   - Published directly to consumers on the [ReLoop Refurbished Store](/store) to extend product life.

2. **Pathway 2: Bulk Parts Recovery (Wholesale Repair Lots)**
   - Devices beyond economic consumer refurbishment with intact sub-components (displays, power ICs, camera modules).
   - Bundled into wholesale lots for verified independent repair shops on our [Vendor Portal](/vendor-portal).

3. **Pathway 3: Responsible Recycling (Zero Landfill)**
   - Obsolete, burnt, or physically compromised hardware.
   - De-manufactured into pure material streams (copper, gold, aluminum, plastics).
   - Smelted with CPCB-authorized partners with zero landfill disposal and certified Electronic Waste Manifests.`,
      action: {
        label: "Browse Refurbished Store",
        href: "/store",
      },
    };
  }

  if (q.includes("vendor") || q.includes("repair shop") || q.includes("wholesale") || q.includes("bulk") || q.includes("lot") || q.includes("b2b")) {
    return {
      markdown: `### 🛠️ Bulk Lots for Verified Independent Repair Shops

ReLoop's Bulk Parts Recovery program provides certified technicians and repair businesses with wholesale hardware inventory for spare parts harvesting.

#### How the Vendor Portal Works:
- **Verified Access:** Repair businesses submit their GSTIN / Business Registration to unlock wholesale tiered pricing.
- **Honest Diagnostics:** Every lot card details the exact source units, diagnostic testing summary, and whether parts are salvageable.
- **Price Lock Protection:** Quotation requests hold inventory and freeze the wholesale rate for 7 days.
- **B2B Tax Invoicing:** Download formal GST tax invoices with HSN code 8548 (electrical e-waste parts) instantly.

Explore our active wholesale inventory on the Vendor Portal.`,
      action: {
        label: "Go to Vendor Portal",
        href: "/vendor-portal",
      },
    };
  }

  if (q.includes("valuation") || q.includes("value") || q.includes("payout") || q.includes("money") || q.includes("price") || q.includes("how much") || q.includes("sell")) {
    return {
      markdown: `### 💡 Device Valuation & Payout Process

ReLoop evaluates devices using an algorithmic benchmark based on physical diagnostic health, market demand for refurbishable units, and secondary parts yield.

#### Factors Determining Your Payout:
- **Core Processing Tier:** CPU / SoC generation, RAM capacity, and storage spec.
- **Battery Cycle Health:** Retained charge capacity percentage.
- **Cosmetic Condition:** Screen scratches, enclosure denting, and keyboard wear.
- **Functionality Score (0–100):** Diagnostic bench results testing WiFi, Bluetooth, display backlight, and charging IC.

#### Payout Disbursement:
- **Instant Digital Approval:** Once our bench technician finalizes the inspection score, an official valuation offer is issued to your dashboard.
- **Direct Bank Transfer:** Once accepted, payment is disbursed via IMPS/NEFT bank transfer with an audit-logged UTR reference number.
*(Note: As ReLoop is running in demonstration mode, all payments are logged under \`PAYMENT_MODE=demo\` without moving real fiat currency).*`,
      action: {
        label: "Check Valuation & Book Pickup",
        href: "/give-ewaste",
      },
    };
  }

  if (q.includes("cable") || q.includes("charger") || q.includes("wire") || q.includes("earphone") || q.includes("adapter") || q.includes("mouse")) {
    return {
      markdown: `### 🔌 Cables, Adapters & Peripheral Electronics

Yes! ReLoop enthusiastically collects all peripheral electronics, regardless of working condition.

#### What We Recover from Accessories:
- **Copper Cores:** Pure electrolytic-grade copper recovered from wire stripping.
- **PVC & TPE Jacketing:** Granulated for industrial rubberized flooring and conduit manufacturing.
- **Rare Earth Magnets:** Extracted from headphone drivers and speaker cones.
- **Gold-Plated Contacts:** Recovered from HDMI, USB, and audio jacks.

#### How to Prepare Small Accessories:
- Bundle tangled cords with paper twists or rubber bands.
- Do not mix alkaline household batteries (AA/AAA) with loose rechargeable lithium packs.
- Add them as "Accessories / Peripherals" when booking a home pickup!`,
      action: {
        label: "Add Cables to a Free Pickup",
        href: "/give-ewaste",
      },
    };
  }

  // Default thoughtful overview response
  return {
    markdown: `### Welcome to EcoGuide by ReLoop

I am your circular electronics assistant. I can assist you with:

- **Safe Disposal:** Instructions for laptops, phones, servers, monitors, batteries, and accessories.
- **Hazard Handling:** Preventing thermal runaway in swollen lithium-ion cells.
- **Data Security:** Certified sanitization compliant with **NIST SP 800-88** and **DoD 5220.22-M**.
- **Three Circular Pathways:** How devices are inspected and routed to **Refurbishment**, **Bulk Parts Recovery**, or **Zero-Landfill Smelting**.
- **Logistics & Valuation:** Scheduling free doorstep pickups and tracking your device status in real time.

How can I help you manage your electronics responsibly today?`,
    action: {
      label: "Schedule a Pickup",
      href: "/give-ewaste",
    },
  };
}

/**
 * Creates an authentic streaming ReadableStream from text
 * Emits chunks at realistic typing intervals (20-30ms)
 */
function createSimulatedStream(
  text: string,
  action?: { label: string; href: string }
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  // Split by words or small token chunks
  const words = text.split(/(\s+)/);
  let index = 0;

  return new ReadableStream({
    async start(controller) {
      function pushNext() {
        if (index < words.length) {
          const chunk = words[index++];
          controller.enqueue(encoder.encode(chunk));
          // Small realistic jitter (15ms - 35ms)
          const delay = Math.floor(Math.random() * 20) + 15;
          setTimeout(pushNext, delay);
        } else {
          // If there's an action, append as structured event or finish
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
        console.warn(`Gemini API returned status ${response.status}. Falling back to EcoGuide intelligence engine.`);
        const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
        return {
          stream: createSimulatedStream(markdown, action),
          suggestedAction: action || null,
        };
      }

      // Transform Gemini SSE stream to plain text stream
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

  // 2. OpenAI / Compatible API implementation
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

  // Fallback for any other provider
  const { markdown, action } = getSimulatedEcoGuideResponse(lastUserMessage);
  return {
    stream: createSimulatedStream(markdown, action),
    suggestedAction: action || null,
  };
}
