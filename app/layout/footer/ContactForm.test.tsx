// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ContactForm from "./ContactForm";
import { openEmailDraft } from "./open-email-draft";

vi.mock("./open-email-draft", () => ({ openEmailDraft: vi.fn() }));

const SAVED = "You’re on the newsletter list!";
const FAILED = /couldn’t add you to the newsletter/;

async function fillAndSend({ newsletter }: { newsletter: boolean }) {
  const user = userEvent.setup();
  await user.selectOptions(screen.getByLabelText("I am a…"), "Other");
  await user.type(screen.getByLabelText("Name"), "Sam");
  await user.type(screen.getByLabelText("Email"), "sam@example.com");
  await user.type(screen.getByLabelText("Message"), "Hello");
  if (newsletter) await user.click(screen.getByRole("checkbox", { name: /added to the newsletter/ }));
  await user.click(screen.getByRole("button", { name: "Send" }));
}

function draft() {
  return new URL(vi.mocked(openEmailDraft).mock.calls[0][0]);
}

describe("ContactForm", () => {
  const siteFetch = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubGlobal("fetch", siteFetch);
    siteFetch.mockResolvedValue(Response.json({ ok: true }));
    render(<ContactForm />);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    siteFetch.mockReset();
    vi.mocked(openEmailDraft).mockReset();
  });

  it("addresses the email draft to the outreach inbox", async () => {
    await fillAndSend({ newsletter: false });
    expect(draft().protocol).toBe("mailto:");
    expect(draft().pathname).toBe("pvd.outreach@yepprogram.org");
    expect(draft().searchParams.get("subject")).toBe("Website inquiry from Sam (Other)");
  });

  it("leaves the newsletter box unchecked by default", () => {
    const checkbox = screen.getByRole<HTMLInputElement>("checkbox", { name: /added to the newsletter/ });
    expect(checkbox.checked).toBe(false);
  });

  it("doesn't sign up visitors who leave the box unchecked", async () => {
    await fillAndSend({ newsletter: false });
    expect(siteFetch).not.toHaveBeenCalled();
    expect(draft().searchParams.get("body")).not.toContain("Newsletter:");
  });

  it("saves a signup when the box is checked", async () => {
    await fillAndSend({ newsletter: true });

    const [url, init] = siteFetch.mock.calls[0];
    expect(url).toBe("/api/newsletter");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({ email: "sam@example.com", name: "Sam", role: "Other" });
    expect(await screen.findByText(SAVED)).toBeTruthy();
    expect(draft().searchParams.get("body")).toContain("Newsletter: Yes");
  });

  it("opens the email draft without waiting for the signup to finish", async () => {
    siteFetch.mockReturnValue(new Promise(() => {}));
    await fillAndSend({ newsletter: true });
    expect(openEmailDraft).toHaveBeenCalledOnce();
  });

  it("tells the visitor when the signup is rejected", async () => {
    siteFetch.mockResolvedValue(Response.json({ ok: false }, { status: 502 }));
    await fillAndSend({ newsletter: true });
    expect(await screen.findByText(FAILED)).toBeTruthy();
    expect(screen.queryByText(SAVED)).toBeNull();
  });

  it("tells the visitor when the network request fails", async () => {
    siteFetch.mockRejectedValue(new TypeError("offline"));
    await fillAndSend({ newsletter: true });
    expect(await screen.findByText(FAILED)).toBeTruthy();
  });

  it("clears the signup message if they resend without the box checked", async () => {
    const user = userEvent.setup();
    await fillAndSend({ newsletter: true });
    await screen.findByText(SAVED);

    await user.click(screen.getByRole("checkbox", { name: /added to the newsletter/ }));
    await user.click(screen.getByRole("button", { name: "Send" }));

    await waitFor(() => expect(screen.queryByText(SAVED)).toBeNull());
  });

  it("doesn't submit while required fields are empty", async () => {
    await userEvent.setup().click(screen.getByRole("button", { name: "Send" }));
    expect(openEmailDraft).not.toHaveBeenCalled();
    expect(siteFetch).not.toHaveBeenCalled();
  });
});
