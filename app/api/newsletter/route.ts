import { NextResponse } from "next/server";
import { saveSignup } from "../../../lib/newsletter-sheet";

// Receives newsletter signups from the contact form and saves them to the Google Sheet.
// Going through the server keeps the Google credentials out of the browser.
// Setup: lib/README-newsletter.md

const EMAIL_PATTERN = /^[a-z0-9][^\s@]*@[^\s@]+\.[^\s@]+$/i;
const MAX_EMAIL_LENGTH = 254;
const MAX_FIELD_LENGTH = 200;

function failure(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  // Hosting dashboards often store the key's line breaks as a literal "\n".
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.NEWSLETTER_SHEET_ID;
  if (!clientEmail || !privateKey || !spreadsheetId) {
    console.error("Missing GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_KEY or NEWSLETTER_SHEET_ID.");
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
    await saveSignup({ email, name, role }, { clientEmail, privateKey, spreadsheetId });
  } catch (error) {
    console.error("Newsletter signup failed.", error);
    return failure("signup_failed", 502);
  }

  return NextResponse.json({ ok: true });
}
