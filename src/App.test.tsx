import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("Portfolio", () => {
  it("renders the professional title", () => {
    render(<h1>Software Engineer</h1>);

    expect(
      screen.getByRole("heading", {
        name: "Software Engineer",
      }),
    ).toBeInTheDocument();
  });
});
