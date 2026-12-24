import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { portfolio } from "./data/portfolio";

function Failing(): never {
  throw new Error("Render failed");
}

describe("Portfolio", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    window.history.replaceState(null, "", "/");
  });

  it("links directly to every section and keeps all professional content visible", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolio.name);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    for (const link of within(nav).getAllByRole("link")) {
      expect(document.querySelector(link.getAttribute("href") ?? "")).toBeVisible();
    }
    for (const job of portfolio.jobs) expect(screen.getByText(job.company)).toBeVisible();
    for (const degree of portfolio.education) expect(screen.getByText(degree.degree)).toBeVisible();
    for (const area of portfolio.nurseio.areas)
      expect(screen.getByText(area.description)).toBeVisible();
    expect(screen.getByRole("link", { name: "View Work" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: portfolio.email })).toHaveAttribute(
      "href",
      portfolio.emailHref,
    );
  });
  it("closes the mobile menu with Escape and restores focus", async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.tab();
    await user.keyboard("{Escape}");
    expect(toggle).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
  it("labels concept art, explains shared storage and hides unavailable actions", () => {
    render(<App />);
    for (const project of Object.values(portfolio.projects)) {
      expect(screen.getByRole("img", { name: project.preview.alt })).toHaveAttribute(
        "src",
        project.preview.src,
      );
    }
    expect(screen.getAllByText(portfolio.headings.preview)).toHaveLength(3);
    expect(screen.getByRole("img", { name: portfolio.architecture.description })).toBeVisible();
    expect(screen.queryByRole("link", { name: /download|live app/i })).toBeNull();
  });
  it("opens and closes Chrome installation instructions", async () => {
    const user = userEvent.setup();
    render(<App />);
    const guide = screen.getByText(portfolio.headings.guide);
    await user.click(guide);
    expect(guide.closest("details")).toHaveAttribute("open");
    expect(screen.getByText(/manifest.json/)).toBeVisible();
    await user.click(guide);
    expect(guide.closest("details")).not.toHaveAttribute("open");
  });
  it("shows a reload action if rendering fails", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      render(
        <ErrorBoundary>
          <Failing />
        </ErrorBoundary>,
      );
      expect(
        screen.getByRole("heading", { name: "The portfolio couldn’t load" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Reload page" })).toBeInTheDocument();
    } finally {
      consoleError.mockRestore();
    }
  });
});
