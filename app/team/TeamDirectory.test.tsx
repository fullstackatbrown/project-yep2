// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import TeamDirectory from "./TeamDirectory";

afterEach(cleanup);

describe("TeamDirectory", () => {
  it("shows a selected team's name and description, and restores the overview on All", async () => {
    const user = userEvent.setup();
    render(
      <TeamDirectory
        teams={["Marketing"]}
        members={[]}
        heading="Our one team"
        teamDescriptions={[{ team: "Marketing", description: "We help student ventures grow." }]}
      />,
    );

    expect(screen.getByRole("heading", { name: "Our one team" })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Marketing" }));
    expect(screen.getByRole("heading", { name: "Marketing" })).toBeTruthy();
    expect(screen.getByText("We help student ventures grow.")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("heading", { name: "Our one team" })).toBeTruthy();
    expect(screen.queryByText("We help student ventures grow.")).toBeNull();
  });

  it("shows a bracketed placeholder description when Cosmic has no entry for the team", async () => {
    const user = userEvent.setup();
    render(
      <TeamDirectory
        teams={["[Team 1]"]}
        members={[]}
        heading="Our six teams"
        teamDescriptions={[]}
      />,
    );

    await user.click(screen.getByRole("button", { name: "[Team 1]" }));
    expect(screen.getByRole("heading", { name: "[Team 1]" })).toBeTruthy();
    expect(screen.getByText("[Team 1 Description]")).toBeTruthy();
  });
});
