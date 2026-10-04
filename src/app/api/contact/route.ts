import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { inquiryEmail, validateInquiry } from "@/lib/contact";
export const runtime = "nodejs";
const rateLimits = new Map<string, { count: number; until: number }>();
const WINDOW = 10 * 60 * 1000;
export async function POST(req: Request) {
  try {
    if (!req.headers.get("content-type")?.includes("application/json"))
      return NextResponse.json(
        { success: false, error: "Please submit the contact form as JSON." },
        { status: 415 },
      );
    const origin = req.headers.get("origin");
    if (origin && origin !== new URL(req.url).origin)
      return NextResponse.json(
        {
          success: false,
          error: "Please submit your inquiry from this website.",
        },
        { status: 403 },
      );
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const now = Date.now();
    for (const [key, value] of rateLimits)
      if (value.until <= now) rateLimits.delete(key);
    const limit = rateLimits.get(ip);
    if (limit && limit.count >= 5)
      return NextResponse.json(
        {
          success: false,
          error:
            "You’ve sent several messages. Please wait 10 minutes or email me directly.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil((limit.until - now) / 1000)),
          },
        },
      );
    // Best-effort per-instance protection; not a distributed rate limit on Vercel.
    if (rateLimits.size < 10000 || limit)
      rateLimits.set(ip, {
        count: (limit?.count || 0) + 1,
        until: limit?.until || now + WINDOW,
      });
    if (Number(req.headers.get("content-length")) > 24000)
      return NextResponse.json(
        {
          success: false,
          error: "The message is too long. Please shorten it and try again.",
        },
        { status: 413 },
      );
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > 24000)
      return NextResponse.json(
        {
          success: false,
          error: "The message is too long. Please shorten it and try again.",
        },
        { status: 413 },
      );
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "The message could not be read. Please try again.",
        },
        { status: 400 },
      );
    }
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      (body as { website: unknown }).website
    )
      return NextResponse.json({ success: true });
    const validated = validateInquiry(body);
    if ("error" in validated)
      return NextResponse.json(
        { success: false, error: validated.error },
        { status: 400 },
      );
    const user = process.env.SMTP_USER,
      password = process.env.SMTP_PASS;
    if (!user || !password)
      return NextResponse.json(
        {
          success: false,
          error:
            "The contact form is temporarily unavailable. Please email rmputhawala@gmail.com directly.",
        },
        { status: 503 },
      );
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass: password },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    try {
      await transporter.sendMail({
        from: { name: "Raj Puthawala Portfolio", address: user },
        to: user,
        replyTo: validated.inquiry.email,
        ...inquiryEmail(validated.inquiry),
      });
    } finally {
      transporter.close();
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(
      "Contact delivery failed:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return NextResponse.json(
      {
        success: false,
        error:
          "Your message could not be sent. Please try again later or email rmputhawala@gmail.com directly.",
      },
      { status: 500 },
    );
  }
}
