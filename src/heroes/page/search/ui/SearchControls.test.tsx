import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { SearchControls } from "./SearchControls";
import { MemoryRouter } from "react-router";

if (typeof window.ResizeObserver === "undefined") {
  class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = ResizeObserver;
}

const renderWithRouter = (initialEntries: string[] = ["/"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <SearchControls />
    </MemoryRouter>,
  );
};
describe("SearchControls", () => {
  test("should render search controls with default values", () => {
    const { container } = renderWithRouter();
    expect(container).toMatchSnapshot();
  });

  test("should set input value when search param name is set", () => {
    renderWithRouter(["/?name=batman"]);
    const input = screen.getByPlaceholderText(
      "Search heroes, villains, powers, teams...",
    );
    expect(input.getAttribute("value")).toBe("batman");
  });

  test("should change params when input is changed and enter is press", () => {
    renderWithRouter(["/?name=batman"]);
    const input = screen.getByPlaceholderText(
      "Search heroes, villains, powers, teams...",
    );
    expect(input.getAttribute("value")).toBe("batman");

    fireEvent.change(input, { target: { value: "superman" } });
    fireEvent.keyDown(input, { key: "Enter" });

    // screen.debug(input);
    expect(input.getAttribute("value")).toBe("superman");
  });

  test("should change params strength when slide changed", () => {
    renderWithRouter(["/?name=batman&active-accordion=advanced-filters"]);
    const slider = screen.getByRole("slider");
    expect(slider.getAttribute("aria-valuenow")).toBe("0");
    expect(slider.getAttribute("aria-valuemin")).toBe("0");
    expect(slider.getAttribute("aria-valuemax")).toBe("10");
    // screen.debug(slider);

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(slider.getAttribute("aria-valuenow")).toBe("1");
    // screen.debug(slider);
  });

  test("should accordion be open when active-accordion param is set", () => {
    renderWithRouter(["/?name=batman&active-accordion=advanced-filters"]);

    const accordion = screen.getByTestId("accordion");

    const accordionItem = accordion.querySelector("div");

    expect(accordionItem?.getAttribute("data-state")).toBe("open");
    // screen.debug(accordion);
  });

  test("should accordion be open when active-accordion param is not set", () => {
    renderWithRouter(["/?name=batman"]);

    const accordion = screen.getByTestId("accordion");

    const accordionItem = accordion.querySelector("div");

    expect(accordionItem?.getAttribute("data-state")).toBe("closed");
  });
});

