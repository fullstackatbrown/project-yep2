import { createSign } from "node:crypto";

// Saves newsletter signups to a Google Sheet as a Google Cloud service account.
// The spreadsheet just needs to be shared with the service account's email as an Editor,
// so whoever owns it (you now, the client later) can change without breaking anything.
// Setup: lib/README-newsletter.md

export const SIGNUP_TAB = "Website Signups";
export const HEADERS = ["Signed up (ET)", "Email", "Name", "Role"];

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_URL = "https://sheets.googleapis.com/v4/spreadsheets";
const SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TIMEOUT_MS = 10_000;

export type SheetConfig = { clientEmail: string; privateKey: string; spreadsheetId: string };
export type Signup = { email: string; name: string; role: string };

let cachedToken: { value: string; expiresAt: number } | null = null;

/** For tests: forget the cached access token. */
export function clearTokenCache() {
  cachedToken = null;
}

function base64url(input: string | Buffer) {
  return Buffer.from(input).toString("base64url");
}

async function request(url: string, init: RequestInit = {}) {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    const error = new Error(`Google API ${response.status}: ${await response.text()}`);
    Object.assign(error, { status: response.status });
    throw error;
  }
  return response.json();
}

/** Trades a signed JWT for an access token, reusing it until shortly before it expires. */
async function getAccessToken({ clientEmail, privateKey }: SheetConfig) {
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;

  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({ iss: clientEmail, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(privateKey, "base64url");

  const result = await request(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claims}.${signature}`,
    }),
  });
  cachedToken = { value: result.access_token, expiresAt: Date.now() + (result.expires_in - 60) * 1000 };
  return cachedToken.value;
}

/** Sortable Eastern-time timestamp, e.g. "2026-11-16 14:03:05". */
function timestamp() {
  return new Date().toLocaleString("sv-SE", { timeZone: "America/New_York" });
}

/**
 * Adds the signup unless that email is already on the list (ignoring case).
 * Creates the "Website Signups" tab, with a frozen header row, if it doesn't exist yet.
 */
export async function saveSignup(signup: Signup, config: SheetConfig) {
  const token = await getAccessToken(config);
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const sheetUrl = `${SHEETS_URL}/${encodeURIComponent(config.spreadsheetId)}`;
  const range = encodeURIComponent(`'${SIGNUP_TAB}'!A:B`);

  let rows: string[][];
  try {
    rows = (await request(`${sheetUrl}/values/${range}`, { headers })).values ?? [];
  } catch (error) {
    // Sheets answers 400 when the tab in the range doesn't exist.
    if ((error as { status?: number }).status !== 400) throw error;
    await request(`${sheetUrl}:batchUpdate`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        requests: [{ addSheet: { properties: { title: SIGNUP_TAB, gridProperties: { frozenRowCount: 1 } } } }],
      }),
    });
    rows = [];
  }

  const email = signup.email.toLowerCase();
  const alreadySignedUp = rows
    .slice(1)
    .some((row) => String(row[1] ?? "").trim().toLowerCase() === email);
  if (alreadySignedUp) return;

  const newRows = rows.length === 0 ? [HEADERS] : [];
  newRows.push([timestamp(), email, signup.name, signup.role]);

  // RAW stores values exactly as typed, so visitor input is never run as a formula.
  await request(`${sheetUrl}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: "POST",
    headers,
    body: JSON.stringify({ values: newRows }),
  });
}
