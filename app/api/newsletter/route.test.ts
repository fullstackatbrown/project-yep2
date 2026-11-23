import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { saveSignup } from "../../../lib/newsletter-sheet";
import { POST } from "./route";

vi.mock("../../../lib/newsletter-sheet", () => ({ saveSignup: vi.fn() }));

const signup = { email: "sam@example.com", name: "Sam", role: "Other" };
const ENV = {
  GOOGLE_SERVICE_ACCOUNT_EMAIL: "robot@project.iam.gserviceaccount.com",
  GOOGLE_SERVICE_ACCOUNT_KEY: "-----BEGIN PRIVATE KEY-----\\nabc\\n-----END PRIVATE KEY-----\\n",
  NEWSLETTER_SHEET_ID: "sheet-123",
};

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/newsletter", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/newsletter", () => {
  const save = vi.mocked(saveSignup);

  beforeEach(() => {
    for (const [name, value] of Object.entries(ENV)) vi.stubEnv(name, value);
    vi.spyOn(console, "error").mockImplementation(() => {});
    save.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    save.mockReset();
  });

  it("saves a valid signup with the configured credentials", async () => {
    const response = await post(signup);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(save).toHaveBeenCalledWith(signup, {
      clientEmail: ENV.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      privateKey: "-----BEGIN PRIVATE KEY-----\nabc\n-----END PRIVATE KEY-----\n",
      spreadsheetId: "sheet-123",
    });
  });

  it("never returns Google errors or credentials to the browser", async () => {
    save.mockRejectedValue(new Error(`Google API 403: ${ENV.GOOGLE_SERVICE_ACCOUNT_EMAIL}`));
    const response = await post(signup);
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain("robot@");
  });

  it("trims whitespace before saving", async () => {
    await post({ email: "  sam@example.com ", name: " Sam ", role: " Other " });
    expect(save.mock.calls[0][0]).toEqual(signup);
  });

  it.each([
    ["no at sign", "sam.example.com"],
    ["no domain dot", "sam@example"],
    ["a space", "sam smith@example.com"],
    ["a formula prefix", "=cmd@example.com"],
    ["an over-long address", `${"a".repeat(250)}@example.com`],
    ["an empty value", ""],
    ["a non-string value", 42],
  ])("rejects an email with %s", async (_label, email) => {
    const response = await post({ ...signup, email });
    expect(response.status).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });

  it.each(["name", "role"])("rejects an over-long %s", async (field) => {
    const response = await post({ ...signup, [field]: "x".repeat(201) });
    expect(response.status).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });

  it.each([
    ["malformed JSON", "{not json"],
    ["a null body", "null"],
  ])("rejects %s", async (_label, body) => {
    const response = await post(body);
    expect(response.status).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });

  it.each(Object.keys(ENV))("returns 503 without %s", async (name) => {
    vi.stubEnv(name, "");
    const response = await post(signup);
    expect(response.status).toBe(503);
    expect(save).not.toHaveBeenCalled();
  });
});
