import { NextResponse } from "next/server";

// Receives newsletter signups from the contact form and passes them to the Google Apps
// Script that writes to the spreadsheet. Going through the server keeps the script's
// secret out of the browser. Setup: lib/README-newsletter.md

const EMAIL_PATTERN = /^[a-z0-9][^\s@]*@[^\s@]+\.[^\s@]+$/i;
const MAX_EMAIL_LENGTH = 254;
const MAX_FIELD_LENGTH = 200;
const SCRIPT_TIMEOUT_MS = 10_000;

function failure(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const scriptUrl = process.env.NEWSLETTER_SCRIPT_URL;
  const secret = process.env.NEWSLETTER_SCRIPT_SECRET;
  if (!scriptUrl || !secret) {
    console.error("Missing NEWSLETTER_SCRIPT_URL or NEWSLETTER_SCRIPT_SECRET.");
    return failure("not_configured", 503);
  }

  let input: Record<string, unknown> | null;
  try {
    input = await request.json();
  } catch {
    return failure("invalid_request", 400);
  }

  const email = text(input?.email);
  const name = text(input?.name);
  const role = text(input?.role);
  if (
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email) ||
    name.length > MAX_FIELD_LENGTH ||
    role.length > MAX_FIELD_LENGTH
  ) {
    return failure("invalid_request", 400);
  }

  try {
    // Apps Script answers a POST with a redirect to the result, which fetch follows.
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, email, name, role }),
      signal: AbortSignal.timeout(SCRIPT_TIMEOUT_MS),
    });
    const result = await response.json();
    if (result?.ok !== true) throw new Error(`Apps Script error: ${result?.error}`);
  } catch (error) {
    console.error("Newsletter signup failed.", error);
    return failure("signup_failed", 502);
  }

  return NextResponse.json({ ok: true });
}
