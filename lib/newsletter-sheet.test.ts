import { createPublicKey, createVerify, generateKeyPairSync } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearTokenCache, HEADERS, saveSignup } from "./newsletter-sheet";

const { privateKey } = generateKeyPairSync("rsa", {
  modulusLength: 2048,
  privateKeyEncoding: { type: "pkcs8", format: "pem" },
  publicKeyEncoding: { type: "spki", format: "pem" },
});
const config = { clientEmail: "robot@project.iam.gserviceaccount.com", privateKey, spreadsheetId: "sheet-123" };
const signup = { email: "sam@example.com", name: "Sam", role: "Other" };

/** A fake Google: answers the token, read, add-tab and append calls, and records them. */
function fakeGoogle({ rows = [] as string[][] | null } = {}) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    calls.push({ url, init });
    if (url.startsWith("https://oauth2.googleapis.com/token")) {
      return Response.json({ access_token: "token-1", expires_in: 3600 });
    }
    if (url.includes(":batchUpdate")) return Response.json({});
    if (url.includes(":append")) return Response.json({});
    // Reading the signups tab. `rows: null` means the tab doesn't exist.
    if (rows === null) return new Response("Unable to parse range", { status: 400 });
    return Response.json({ values: rows });
  });
  vi.stubGlobal("fetch", fetchMock);
  const body = (call?: { init?: RequestInit }) => JSON.parse(String(call?.init?.body));
  return {
    calls,
    fetchMock,
    appended: () => body(calls.find((call) => call.url.includes(":append"))).values as string[][] | undefined,
    appendCall: () => calls.find((call) => call.url.includes(":append")),
    batchUpdate: () => calls.find((call) => call.url.includes(":batchUpdate")),
    body,
  };
}

describe("saveSignup", () => {
  beforeEach(() => clearTokenCache());
  afterEach(() => vi.unstubAllGlobals());

  it("signs in with a JWT signed by the service account key", async () => {
    const google = fakeGoogle();
    await saveSignup(signup, config);

    const form = new URLSearchParams(String(google.calls[0].init?.body));
    expect(form.get("grant_type")).toBe("urn:ietf:params:oauth:grant-type:jwt-bearer");
    const [header, claims, signature] = form.get("assertion")!.split(".");
    const verified = createVerify("RSA-SHA256")
      .update(`${header}.${claims}`)
      .verify(createPublicKey(privateKey), signature, "base64url");
    expect(verified).toBe(true);
    expect(JSON.parse(Buffer.from(claims, "base64url").toString())).toMatchObject({
      iss: config.clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
    });
  });

  it("writes headers and the signup to an empty tab, as raw values", async () => {
    const google = fakeGoogle({ rows: [] });
    await saveSignup(signup, config);

    const rows = google.appended()!;
    expect(rows[0]).toEqual(HEADERS);
    expect(rows[1].slice(1)).toEqual(["sam@example.com", "Sam", "Other"]);
    expect(rows[1][0]).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    expect(google.appendCall()!.url).toContain("valueInputOption=RAW");
    expect(google.appendCall()!.init?.headers).toMatchObject({ Authorization: "Bearer token-1" });
  });

  it("appends only the signup when the tab already has rows", async () => {
    const google = fakeGoogle({ rows: [HEADERS.slice(0, 2), ["earlier", "first@example.com"]] });
    await saveSignup(signup, config);
    expect(google.appended()).toHaveLength(1);
  });

  it("doesn't add an email twice, ignoring case", async () => {
    const google = fakeGoogle({ rows: [HEADERS.slice(0, 2), ["earlier", " SAM@Example.com"]] });
    await saveSignup(signup, config);
    expect(google.appendCall()).toBeUndefined();
  });

  it("creates the tab with a frozen header row when it's missing", async () => {
    const google = fakeGoogle({ rows: null });
    await saveSignup(signup, config);

    expect(google.body(google.batchUpdate())).toEqual({
      requests: [
        { addSheet: { properties: { title: "Website Signups", gridProperties: { frozenRowCount: 1 } } } },
      ],
    });
    expect(google.appended()![0]).toEqual(HEADERS);
  });

  it("reuses the access token across signups", async () => {
    const google = fakeGoogle();
    await saveSignup(signup, config);
    await saveSignup({ ...signup, email: "alex@example.com" }, config);
    expect(google.calls.filter((call) => call.url.includes("oauth2"))).toHaveLength(1);
  });

  it("throws when Google rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("forbidden", { status: 403 })));
    await expect(saveSignup(signup, config)).rejects.toThrow("Google API 403");
  });
});
