import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import { portfolio } from "./data/portfolio";

function Failing(): never {
  throw new Error("Render failed");
}

describe("Portfolio", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("keeps two main sections and opens the selected view through its anchor", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolio.name);
    const main = screen.getByRole("main");
    expect(main.querySelectorAll(":scope > section")).toHaveLength(2);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    for (const link of within(nav).getAllByRole("link")) {
      const id = link.getAttribute("href")?.slice(1) ?? "";
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "View Work" })).toHaveAttribute("href", "#projects");

    const views = screen.getByRole("navigation", { name: "Portfolio views" });
    await user.click(within(views).getByRole("link", { name: "About" }));
    expect(await screen.findByRole("heading", { name: "About" })).toBeInTheDocument();
    expect(within(views).getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(window.location.hash).toBe("#about");
    for (const { degree } of portfolio.education) {
      expect(screen.getByText(degree)).toBeInTheDocument();
    }
    expect(screen.queryByRole("heading", { name: "Selected Projects" })).not.toBeInTheDocument();
  });

  it("reveals the email action from the contact dial", async () => {
    const user = userEvent.setup();
    render(<App />);
    const dial = screen.getByRole("button", { name: "Open contact details" });
    expect(dial).toHaveAttribute("aria-expanded", "false");
    await user.click(dial);
    expect(screen.getByRole("button", { name: "Close contact details" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("link", { name: portfolio.email })).toHaveAttribute(
      "href",
      portfolio.emailHref,
    );
    await user.click(dial);
    expect(dial).toHaveAttribute("aria-expanded", "false");
  });

  it("expands and collapses employment details", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "#experience");
    render(<App />);
    const summary = screen.getAllByText("Selected Contributions")[0];
    const disclosure = summary.closest("details");

    expect(disclosure).not.toHaveAttribute("open");
    await user.click(summary);
    expect(disclosure).toHaveAttribute("open");
    await user.click(summary);
    expect(disclosure).not.toHaveAttribute("open");
  });

  it("switches the featured project contribution and exposes its selected state", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "#experience");
    render(<App />);
    const button = await screen.findByRole("button", { name: "Managing shifts" });
    button.focus();
    await user.keyboard("{Enter}");

    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Finding professionals" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(
      await screen.findByText(/Facility dashboards supported quick shift posting/),
    ).toBeInTheDocument();
  });

  it("opens the web wallet in a separate tab and exposes the shared data flow", () => {
    render(<App />);
    const web = screen.getByRole("link", { name: /view live app/i });
    expect(web).toHaveAttribute("href", portfolio.projects.web.href);
    expect(web).toHaveAttribute("target", "_blank");
    expect(
      screen.getByRole("img", { name: portfolio.architecture.description }),
    ).toBeInTheDocument();
  });

  it("opens the Chrome download and unpacked installation guide", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Chrome Extension" }));
    expect(screen.getByRole("button", { name: "Chrome Extension" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // jsdom does not implement showModal. Chrome covers native focus and dismissal.
    const nativeDialog = screen.getByRole("dialog", { hidden: true });
    Object.defineProperty(nativeDialog, "showModal", {
      value: () => nativeDialog.setAttribute("open", ""),
    });
    await user.click(screen.getByRole("button", { name: "Install Extension" }));
    const guide = screen.getByRole("dialog", { name: "Install the Chrome Extension" });
    const download = within(guide).getByRole("link", { name: "Download Extension" });
    expect(download).toHaveAttribute("href", portfolio.projects.extension.href);
    expect(download).toHaveAttribute("download");
    const steps = within(guide).getByText("Install an Unpacked Extension");
    expect(steps.closest("details")).toHaveAttribute("open");
    await user.click(steps);
    expect(steps.closest("details")).not.toHaveAttribute("open");
  });

  it("offers an APK download and shows Android installation guidance on activation", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Wallet Mobile App" }));
    const download = screen.getByRole("link", { name: "Download APK" });
    expect(download).toHaveAttribute("href", portfolio.projects.mobile.href);
    expect(download).toHaveAttribute("download");
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    await user.click(download);
    expect(screen.getByRole("status")).toHaveTextContent(portfolio.downloads.mobileUnavailable);
    expect(screen.getByRole("status")).toHaveTextContent(portfolio.downloads.mobileNotice);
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
