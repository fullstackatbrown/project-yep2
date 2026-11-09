import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const SCRIPT_URL = "https://script.google.com/macros/s/test/exec";
const signup = { email: "sam@example.com", name: "Sam", role: "Other" };

function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/newsletter", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/newsletter", () => {
  const scriptFetch = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubEnv("NEWSLETTER_SCRIPT_URL", SCRIPT_URL);
    vi.stubEnv("NEWSLETTER_SCRIPT_SECRET", "test-secret");
    vi.stubGlobal("fetch", scriptFetch);
    vi.spyOn(console, "error").mockImplementation(() => {});
    scriptFetch.mockResolvedValue(Response.json({ ok: true }));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    scriptFetch.mockReset();
  });

  it("forwards a valid signup to Apps Script with the secret", async () => {
    const response = await post(signup);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    const [url, init] = scriptFetch.mock.calls[0];
    expect(url).toBe(SCRIPT_URL);
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({ ...signup, secret: "test-secret" });
  });

  it("never returns the secret to the browser", async () => {
    scriptFetch.mockResolvedValue(Response.json({ ok: false, error: "unauthorized" }));
    const response = await post(signup);
    expect(await response.text()).not.toContain("test-secret");
  });

  it("trims whitespace before forwarding", async () => {
    await post({ email: "  sam@example.com ", name: " Sam ", role: " Other " });
    expect(JSON.parse(String(scriptFetch.mock.calls[0][1]?.body))).toMatchObject(signup);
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
    expect(scriptFetch).not.toHaveBeenCalled();
  });

  it.each(["name", "role"])("rejects an over-long %s", async (field) => {
    const response = await post({ ...signup, [field]: "x".repeat(201) });
    expect(response.status).toBe(400);
    expect(scriptFetch).not.toHaveBeenCalled();
  });

  it.each([
    ["malformed JSON", "{not json"],
    ["a null body", "null"],
  ])("rejects %s", async (_label, body) => {
    const response = await post(body);
    expect(response.status).toBe(400);
    expect(scriptFetch).not.toHaveBeenCalled();
  });

  it.each(["NEWSLETTER_SCRIPT_URL", "NEWSLETTER_SCRIPT_SECRET"])("returns 503 without %s", async (name) => {
    vi.stubEnv(name, "");
    const response = await post(signup);
    expect(response.status).toBe(503);
    expect(scriptFetch).not.toHaveBeenCalled();
  });

  it("returns 502 when Apps Script reports an error", async () => {
    scriptFetch.mockResolvedValue(Response.json({ ok: false, error: "server_error" }));
    expect((await post(signup)).status).toBe(502);
  });

  it("returns 502 when Apps Script returns an HTML error page", async () => {
    scriptFetch.mockResolvedValue(new Response("<html>Error</html>"));
    expect((await post(signup)).status).toBe(502);
  });

  it("returns 502 when Apps Script can't be reached", async () => {
    scriptFetch.mockRejectedValue(new TypeError("fetch failed"));
    expect((await post(signup)).status).toBe(502);
  });
});
