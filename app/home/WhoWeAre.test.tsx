// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import WhoWeAre from "./WhoWeAre";

afterEach(cleanup);

const DESCRIPTION = "First sentence as the lead. Second sentence as the body.";

describe("WhoWeAre", () => {
  it("uses the first sentence as the lead and the rest as body copy", () => {
    render(<WhoWeAre description={DESCRIPTION} image={null} />);

    expect(screen.getByRole("heading", { name: "Who We Are" })).toBeTruthy();
    expect(screen.getByText("First sentence as the lead.")).toBeTruthy();
    expect(screen.getByText("Second sentence as the body.")).toBeTruthy();
    expect(screen.getByRole("link", { name: /learn more/i }).getAttribute("href")).toBe("/about");
  });

  it("renders nothing when the copy is blank", () => {
    const { container } = render(<WhoWeAre description="   " image={null} />);

    expect(container.querySelector("section")).toBeNull();
  });

  it("shows the workshop photo when Cosmic has one", () => {
    render(
      <WhoWeAre
        description={DESCRIPTION}
        image={{ url: "https://example.com/workshop.jpg", alt: "Students at a workshop" }}
      />,
    );

    expect(screen.getByRole("img", { name: "Students at a workshop" })).toBeTruthy();
  });
});
