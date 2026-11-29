import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("loads topics and filters them by category", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText("12 topics")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Land" }));

    expect(screen.getByText("3 topics")).toBeInTheDocument();
  });

  it("shows the empty state when nothing matches the search", async () => {
    const user = userEvent.setup();
    render(<App />);
    await screen.findByText("12 topics");

    await user.type(screen.getByRole("searchbox"), "xyz");

    expect(screen.getByText("No topics found")).toBeInTheDocument();
  });
});
