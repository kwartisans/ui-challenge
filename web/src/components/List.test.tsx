import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import List from "./List";
import { getTopics } from "../services/topicService";
import type { TopicsResponse } from "../data/mockTopics";

vi.mock("../services/topicService", () => ({
  getTopics: vi.fn(),
}));

const mockTopics: TopicsResponse = {
  count: 3,
  topics: [
    {
      id: 1,
      category: "Labour",
      title: "Employment Contracts",
      summary: "Understanding employment agreements",
      lawReference: "Labour Law",
      isPopular: true,
    },
    {
      id: 2,
      category: "Land",
      title: "Land Ownership",
      summary: "Understanding land ownership rights",
      lawReference: "Land Law",
      isPopular: false,
    },
    {
      id: 3,
      category: "Family",
      title: "Marriage Rights",
      summary: "Understanding family law",
      lawReference: "Family Law",
      isPopular: false,
    },
  ],
};

describe("List", () => {
  beforeEach(() => {
    vi.mocked(getTopics).mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows a loading state until topics are fetched", () => {
    vi.mocked(getTopics).mockReturnValue(new Promise<TopicsResponse>(() => {}));

    render(<List category="All" search="" />);

    expect(screen.getByText("Loading topics...")).toBeInTheDocument();
  });

  it("renders the fetched topics", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="All" search="" />);

    expect(await screen.findByText("Employment Contracts")).toBeInTheDocument();
    expect(screen.getByText("Land Ownership")).toBeInTheDocument();
    expect(screen.getByText("Marriage Rights")).toBeInTheDocument();
    expect(screen.getByText("3 topics")).toBeInTheDocument();
  });

  it("filters topics by category", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="Labour" search="" />);

    expect(await screen.findByText("Employment Contracts")).toBeInTheDocument();
    expect(screen.queryByText("Land Ownership")).not.toBeInTheDocument();
    expect(screen.queryByText("Marriage Rights")).not.toBeInTheDocument();
  });

  it("filters topics by title", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="All" search="ownership" />);

    expect(await screen.findByText("Land Ownership")).toBeInTheDocument();
    expect(screen.queryByText("Employment Contracts")).not.toBeInTheDocument();
  });

  it("filters topics by summary", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="All" search="agreements" />);

    expect(await screen.findByText("Employment Contracts")).toBeInTheDocument();
    expect(screen.queryByText("Land Ownership")).not.toBeInTheDocument();
    expect(screen.queryByText("Marriage Rights")).not.toBeInTheDocument();
  });

  it("matches the search term regardless of case", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="All" search="MARRIAGE" />);

    expect(await screen.findByText("Marriage Rights")).toBeInTheDocument();
    expect(screen.queryByText("Land Ownership")).not.toBeInTheDocument();
  });

  it("shows an empty state when no topics match", async () => {
    vi.mocked(getTopics).mockResolvedValue(mockTopics);

    render(<List category="Business" search="" />);

    expect(await screen.findByText("No topics found")).toBeInTheDocument();
  });

  it("shows an error state and retries by reloading the page", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(getTopics).mockRejectedValue(new Error("Network error"));

    const reload = vi.fn();
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...window.location, reload },
    });

    render(<List category="All" search="" />);

    expect(
      await screen.findByText("Unable to load topics. Please try again."),
    ).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(reload).toHaveBeenCalledOnce();
  });
});
