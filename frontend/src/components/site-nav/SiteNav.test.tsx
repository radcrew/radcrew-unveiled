import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { services } from "@/content/services";
import { SiteNav } from ".";

const renderNav = () =>
  render(
    <MemoryRouter>
      <SiteNav />
    </MemoryRouter>,
  );

describe("SiteNav", () => {
  it("opens a menu panel on click and lists its links", () => {
    renderNav();
    const trigger = screen.getByRole("button", { name: "Services" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = screen.getByRole("region", { name: "Services" });
    expect(panel).toHaveAttribute("id", trigger.getAttribute("aria-controls"));
    for (const service of services) {
      expect(screen.getByRole("link", { name: new RegExp(service.title) })).toHaveAttribute("href", `/services/${service.slug}`);
    }
  });

  it("closes the panel on Escape and returns focus to its trigger", () => {
    renderNav();
    const trigger = screen.getByRole("button", { name: "Work" });
    fireEvent.click(trigger);
    expect(screen.getByRole("region", { name: "Work" })).toBeInTheDocument();

    fireEvent.keyDown(trigger, { key: "Escape" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("shows one panel at a time", () => {
    renderNav();
    fireEvent.click(screen.getByRole("button", { name: "Services" }));
    fireEvent.click(screen.getByRole("button", { name: "Company" }));

    expect(screen.getByRole("button", { name: "Services" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("region", { name: "Company" })).toBeInTheDocument();
  });
});
