import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { beforeEach, describe, expect, it, vi } from "vitest";

const SCRIPT = readFileSync(join(__dirname, "newsletter-apps-script.gs"), "utf8");
const SECRET = "test-secret";

class FakeSheet {
  rows: unknown[][] = [];
  appendRow(row: unknown[]) {
    this.rows.push(row);
  }
  getLastRow() {
    return this.rows.length;
  }
  getRange(row: number, column: number, rowCount: number) {
    return {
      getValues: () => this.rows.slice(row - 1, row - 1 + rowCount).map((values) => [values[column - 1]]),
    };
  }
}

/** Runs the real .gs file with fake versions of the Google services it calls. */
function loadScript({ secret = SECRET as string | null, sheet = null as FakeSheet | null } = {}) {
  const lock = { waitLock: vi.fn(), hasLock: vi.fn(() => true), releaseLock: vi.fn() };
  const created = sheet ?? new FakeSheet();
  let existing = sheet;
  const context = {
    console: { error: vi.fn() },
    LockService: { getScriptLock: () => lock },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => secret }) },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: () => existing,
        insertSheet: () => (existing = created),
      }),
    },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: (content: string) => ({ setMimeType: () => JSON.parse(content) }),
    },
  } as Record<string, unknown>;
  runInNewContext(SCRIPT, context);

  const doPost = context.doPost as (event: { postData: { contents: string } }) => unknown;
  return {
    sheet: created,
    lock,
    post: (body: unknown) =>
      doPost({ postData: { contents: typeof body === "string" ? body : JSON.stringify(body) } }),
  };
}

const signup = { secret: SECRET, email: "sam@example.com", name: "Sam", role: "Other" };
const signupRows = (sheet: FakeSheet) => sheet.rows.slice(1);

describe("newsletter Apps Script", () => {
  let script: ReturnType<typeof loadScript>;

  beforeEach(() => {
    script = loadScript();
  });

  it("creates the tab with headers and saves a signup", () => {
    expect(script.post(signup)).toEqual({ ok: true });
    expect(script.sheet.rows[0]).toEqual(["Signed up", "Email", "Name", "Role"]);
    expect(signupRows(script.sheet)).toHaveLength(1);
    expect(signupRows(script.sheet)[0].slice(1)).toEqual(["sam@example.com", "Sam", "Other"]);
  });

  it("doesn't add an email twice, ignoring case and spaces", () => {
    script.post(signup);
    expect(script.post({ ...signup, email: "  SAM@Example.com " })).toEqual({ ok: true });
    expect(signupRows(script.sheet)).toHaveLength(1);
  });

  it("adds a different email to an existing tab", () => {
    const sheet = new FakeSheet();
    sheet.appendRow(["Signed up", "Email", "Name", "Role"]);
    sheet.appendRow(["earlier", "first@example.com", "First", "Other"]);
    const existing = loadScript({ sheet });

    existing.post(signup);
    expect(signupRows(sheet).map((row) => row[1])).toEqual(["first@example.com", "sam@example.com"]);
  });

  it.each(["=IMPORTXML(1)", "+1", "-1", "@SUM(1)"])("keeps %s from running as a formula", (name) => {
    script.post({ ...signup, name });
    expect(signupRows(script.sheet)[0][2]).toBe(`'${name}`);
  });

  it.each([
    ["a wrong secret", { ...signup, secret: "nope" }],
    ["no secret", { email: signup.email }],
  ])("rejects %s without touching the sheet", (_label, body) => {
    expect(script.post(body)).toEqual({ ok: false, error: "unauthorized" });
    expect(script.sheet.rows).toHaveLength(0);
  });

  it("rejects everything when no secret is configured", () => {
    const unconfigured = loadScript({ secret: null });
    expect(unconfigured.post({ ...signup, secret: null })).toEqual({ ok: false, error: "unauthorized" });
    expect(unconfigured.sheet.rows).toHaveLength(0);
  });

  it("rejects a missing email", () => {
    expect(script.post({ ...signup, email: "  " })).toEqual({ ok: false, error: "missing_email" });
  });

  it("reports malformed JSON", () => {
    expect(script.post("{not json")).toEqual({ ok: false, error: "server_error" });
  });

  it("releases the lock after saving", () => {
    script.post(signup);
    expect(script.lock.waitLock).toHaveBeenCalledOnce();
    expect(script.lock.releaseLock).toHaveBeenCalledOnce();
  });

  it("reports failure when the lock isn't available", () => {
    script.lock.waitLock.mockImplementation(() => {
      throw new Error("timed out");
    });
    script.lock.hasLock.mockReturnValue(false);

    expect(script.post(signup)).toEqual({ ok: false, error: "server_error" });
    expect(script.sheet.rows).toHaveLength(0);
    expect(script.lock.releaseLock).not.toHaveBeenCalled();
  });
});
