import { fireEvent, render, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { describe, expect, it, vi } from "vitest";
import { WorkGrid } from "@/src/components/WorkGrid";
import { portfolio } from "@/src/content/portfolio";

describe("WorkGrid", () => {
  it("shows six campaigns first and reveals every supplied campaign", () => {
    const { container } = render(<WorkGrid campaigns={portfolio.campaigns} />);

    expect(screen.getAllByRole("article")).toHaveLength(6);
    expect(screen.getByRole("link", { name: /Acer campaign.*42M views/i })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: /view all work/i }));
    expect(screen.getAllByRole("article")).toHaveLength(10);
    expect(screen.getByText("250K views")).toBeVisible();
    expect(
      [...container.querySelectorAll("#campaign-grid img")].every(
        (image) =>
          image.getAttribute("loading") === "eager" &&
          image.getAttribute("src")?.startsWith("/work/"),
      ),
    ).toBe(true);
  });

  it("loads a selected social preview only after the preview control is used", () => {
    render(<WorkGrid campaigns={portfolio.campaigns} />);

    expect(screen.queryByTitle(/social post preview/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /preview viral tech find/i }));

    expect(screen.getByRole("dialog")).toBeVisible();
    expect(screen.getByTitle("Viral Tech Find social post preview")).toHaveAttribute(
      "src",
      portfolio.campaigns[0].href,
    );
    expect(screen.getByRole("link", { name: "Open on TikTok" })).toHaveAttribute(
      "href",
      portfolio.campaigns[0].href,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close preview" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not reopen a native dialog that is already open", () => {
    const showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    });
    Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
      configurable: true,
      value: showModal,
    });

    render(
      <StrictMode>
        <WorkGrid campaigns={portfolio.campaigns} />
      </StrictMode>,
    );
    fireEvent.click(screen.getByRole("button", { name: /preview viral tech find/i }));

    expect(showModal).toHaveBeenCalledTimes(1);
    delete (HTMLDialogElement.prototype as { showModal?: unknown }).showModal;
  });
});
