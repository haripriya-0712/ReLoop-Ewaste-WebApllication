import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { streamChatCompletion, type ChatMessagePayload } from "@/lib/ai/provider";

// Rate limiting in-memory store for dev/demo safety (50 requests per minute per IP)
const ipRateLimits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipRateLimits.get(ip);

  if (!entry || now > entry.resetAt) {
    ipRateLimits.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }

  if (entry.count >= 50) {
    return false;
  }

  entry.count++;
  return true;
}

const chatRequestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system"]),
      content: z.string().min(1, "Message cannot be empty").max(2000, "Message exceeds 2,000 characters"),
    })
  ).min(1, "At least one message is required"),
  sessionId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    // 1. IP Rate Limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before asking EcoGuide again." },
        { status: 429 }
      );
    }

    // 2. Body parsing and validation
    const json = await req.json();
    const parseResult = chatRequestSchema.safeParse(json);

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const { messages } = parseResult.data;

    // 3. Basic sanitization: strip dangerous HTML tags
    const sanitizedMessages: ChatMessagePayload[] = messages.map((m) => ({
      role: m.role,
      content: m.content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ""),
    }));

    // 4. Call provider wrapper
    const { stream, suggestedAction } = await streamChatCompletion(sanitizedMessages);

    // 5. Stream back response with contextual action in response headers
    const headers = new Headers({
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    });

    if (suggestedAction) {
      headers.set("X-Suggested-Action", JSON.stringify(suggestedAction));
    }

    return new Response(stream, { headers });
  } catch (error: any) {
    console.error("EcoGuide /api/chat error:", error);
    return NextResponse.json(
      { error: "Internal server error while processing EcoGuide query.", message: error?.message },
      { status: 500 }
    );
  }
}

