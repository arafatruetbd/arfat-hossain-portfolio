import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const FIELD_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

const globalRateLimit = globalThis as typeof globalThis & {
  contactRateLimit?: Map<string, RateLimitEntry>;
};

// Best-effort only on serverless: each warm function instance keeps its own map.
// Vercel cold starts and parallel instances do not share this state.
const contactRateLimit =
  globalRateLimit.contactRateLimit ?? new Map<string, RateLimitEntry>();

if (process.env.NODE_ENV !== "production") {
  globalRateLimit.contactRateLimit = contactRateLimit;
}

function jsonError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ success: false, error: message }, { status, headers });
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();

  for (const [key, entry] of contactRateLimit) {
    if (entry.resetAt <= now) {
      contactRateLimit.delete(key);
    }
  }

  const current = contactRateLimit.get(ip);

  if (!current) {
    contactRateLimit.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return null;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  }

  current.count += 1;
  return null;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character
  );
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return jsonError("Please submit a valid contact form.", 400);
  }

  // Bots commonly populate fields that are hidden from real visitors.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const retryAfter = isRateLimited(getClientIp(request));

  if (retryAfter !== null) {
    return jsonError(
      "Too many messages were submitted. Please try again in 15 minutes.",
      429,
      { "Retry-After": String(retryAfter) }
    );
  }

  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return jsonError("Please complete all required fields.", 400);
  }

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();
  const message = body.message.trim();

  if (
    name.length < FIELD_LIMITS.name.min ||
    name.length > FIELD_LIMITS.name.max
  ) {
    return jsonError(
      `Name must be between ${FIELD_LIMITS.name.min} and ${FIELD_LIMITS.name.max} characters.`,
      400
    );
  }

  if (email.length > FIELD_LIMITS.email.max || !isValidEmail(email)) {
    return jsonError("Please enter a valid email address.", 400);
  }

  if (
    message.length < FIELD_LIMITS.message.min ||
    message.length > FIELD_LIMITS.message.max
  ) {
    return jsonError(
      `Message must be between ${FIELD_LIMITS.message.min} and ${FIELD_LIMITS.message.max} characters.`,
      400
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) {
    console.error("Contact form email delivery is not configured.");
    return jsonError(
      "Email delivery is temporarily unavailable. Please use the direct email button.",
      500
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const subjectName = name.replace(/[\r\n]+/g, " ");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New portfolio message from ${subjectName}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <h2>New portfolio message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        `,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Resend rejected a contact email with status ${response.status}.`);
      return jsonError(
        "Your message could not be delivered. Please try again or use the direct email button.",
        502
      );
    }

    const result = (await response.json()) as { id?: string };

    if (!result.id) {
      console.error("Resend accepted the request without returning an email ID.");
      return jsonError(
        "Your message could not be confirmed. Please try again or use the direct email button.",
        502
      );
    }

    return NextResponse.json(
      { success: true, message: "Your message was sent successfully." },
      { status: 200 }
    );
  } catch {
    console.error("Contact email delivery failed.");
    return jsonError(
      "Email delivery is temporarily unavailable. Please try again or use the direct email button.",
      502
    );
  }
}
