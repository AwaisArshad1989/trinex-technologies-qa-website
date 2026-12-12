import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation/contact";

type RateEntry = {
  count: number;
  resetAt: number;
};

const rateEntries = new Map<string, RateEntry>();

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function applyRateLimit(ip: string) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const limit = 5;
  const entry = rateEntries.get(ip);

  if (!entry || entry.resetAt <= now) {
    rateEntries.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (!applyRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many enquiries were submitted. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request data." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL;

  if (!apiKey || apiKey === "re_placeholder" || !from || !to) {
    return NextResponse.json(
      { ok: false, message: "Email delivery is not configured yet. Please contact the site owner." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const values = parsed.data;
  const text = [
    `Full name: ${values.fullName}`,
    `Business email: ${values.businessEmail}`,
    `Company: ${values.company || "Not provided"}`,
    `Service: ${values.service}`,
    `Budget: ${values.budget || "Not provided"}`,
    `Timeline: ${values.timeline || "Not provided"}`,
    "",
    "Project description:",
    values.description,
  ].join("\n");

  try {
    const result = await resend.emails.send({
      from,
      to,
      replyTo: values.businessEmail,
      subject: `QA project enquiry - ${values.service} - ${values.fullName}`,
      text,
    });

    if (result.error) {
      return NextResponse.json(
        { ok: false, message: "The email provider rejected the enquiry. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "The enquiry could not be delivered. Please try again later." },
      { status: 502 },
    );
  }
}
