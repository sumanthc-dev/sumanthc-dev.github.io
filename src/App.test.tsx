import { fireEvent, render, screen, within } from "@testing-library/react";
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
    expect(screen.getByRole("img", { name: portfolio.hero.art })).toHaveAttribute(
      "src",
      `${import.meta.env.BASE_URL}images/stack.webp`,
    );
    expect(document.querySelector(".brand img")).toHaveAttribute(
      "src",
      `${import.meta.env.BASE_URL}favicon.svg`,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolio.name);
    expect(screen.getByText(portfolio.intro)).toBeVisible();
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
  it("accents selected text links on mouse hover and respects motion preferences", () => {
    const cursorPreference = {
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal("matchMedia", (query: string) =>
      query.includes("any-pointer") ? cursorPreference : { matches: false, addListener: vi.fn() },
    );
    const { container } = render(<App />);
    const accent = container.querySelector(".cursor-accent");
    const link = screen.getByRole("link", { name: "GitHub" });

    fireEvent.pointerMove(link, { pointerType: "mouse", clientX: 80, clientY: 120 });
    expect(accent).toHaveAttribute("data-visible");
    expect(accent).toHaveStyle({ transform: "translate3d(80px, 120px, 0)" });

    fireEvent.pointerMove(screen.getByRole("heading", { level: 1 }), { pointerType: "mouse" });
    expect(accent).not.toHaveAttribute("data-visible");

    fireEvent.pointerMove(link, { pointerType: "touch" });
    expect(accent).not.toHaveAttribute("data-visible");

    cursorPreference.matches = false;
    fireEvent.pointerMove(link, { pointerType: "mouse" });
    expect(accent).not.toHaveAttribute("data-visible");
  });
  it("shows fanned project screenshots and links to the website, downloads, and profiles", () => {
    render(<App />);
    for (const [kind, project] of Object.entries(portfolio.projects)) {
      const heading = screen.getByRole("heading", { name: project.name });
      expect(heading).toBeVisible();
      const article = heading.closest("article");
      if (!article) throw new Error("Missing project article");
      const previews = within(within(article).getByRole("figure")).getAllByRole("img");
      expect(previews).toHaveLength(kind === "extension" ? 2 : 3);
      expect(previews[0]).toHaveAccessibleName(project.preview.alt);
      expect(previews[0]).toHaveAttribute("src", project.preview.src);
      for (const preview of previews) expect(preview).toHaveAttribute("loading", "lazy");
      if (project.download) {
        const download = screen.getByRole("link", { name: project.download.label });
        expect(download).toHaveAttribute("href", project.download.href);
        expect(download).toHaveAttribute("target", "_blank");
      }
    }
    for (const profile of portfolio.socialLinks) {
      const link = screen.getByRole("link", { name: profile.label });
      expect(link).toHaveAttribute("href", profile.href);
      expect(link).toHaveAttribute("target", "_blank");
    }
    expect(screen.getByRole("img", { name: portfolio.architecture.description })).toBeVisible();
    const website = screen.getByRole("link", { name: "Visit RupeeFlow Web" });
    expect(website).toHaveAttribute("href", "https://rupeeflow-liart.vercel.app/");
    expect(website).toHaveAttribute("target", "_blank");
  });
  it("reveals project screenshots with links to the full-size images", async () => {
    const user = userEvent.setup();
    render(<App />);
    for (const project of Object.values(portfolio.projects)) {
      const article = screen.getByRole("heading", { name: project.name }).closest("article");
      if (!article) throw new Error("Missing project article");
      const gallery = within(article);
      const summary = gallery.getByText(portfolio.headings.screenshots);
      await user.click(summary);
      expect(summary.closest("details")).toHaveAttribute("open");
      for (const screenshot of project.screenshots) {
        const link = gallery.getByRole("link", { name: screenshot.alt });
        expect(link).toHaveAttribute("href", screenshot.src);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toBeVisible();
      }
    }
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
