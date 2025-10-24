import { describe, expect, test, vi } from "vitest";
import { appRouter } from "./app.router";
import { render, screen } from "@testing-library/react";
import {
  createMemoryRouter,
  Outlet,
  RouterProvider,
  useParams,
} from "react-router";
// import { HeroPage } from "@/heroes/page/hero/HeroPage";
// import { AdminPage } from "@/admin/page/AdminPage";
// import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
// import { AdminLayout } from "@/admin/layouts/AdminLayout";
// import { lazy } from "react";
// import { HomePage } from "@/heroes/page/home/HomePage";

vi.mock("@/heroes/page/home/HomePage", () => ({
  HomePage: () => <div data-testid="home-page">HomePage</div>,
}));

vi.mock("@/heroes/layouts/HeroesLayout", () => ({
  HeroesLayout: () => (
    <div data-testid="heroes-layout">
      <Outlet />
    </div>
  ),
}));

vi.mock("@/heroes/page/hero/HeroPage", () => ({
  HeroPage: () => {
    const { idSlug = "" } = useParams();
    return <div data-testid="hero-page">HeroPage - {idSlug}</div>;
  },
}));

vi.mock("@/heroes/page/search/SearchPage", () => ({
  default: () => <div data-testid="search-page">SearchPage</div>,
}));

describe("appRouter", () => {
  test("should be configure as expacted", () => {
    expect(appRouter.routes).toMatchSnapshot();
  });

  test("should render home page at route path", () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ["/"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByTestId("home-page")).toBeDefined();
  });

  test("should render hero page at /hero/:idSlug path", () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ["/heroes/superman"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByTestId("hero-page").innerHTML).toContain("superman");
  });

  test("should render search page at /search path", async () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ["/search"],
    });
    render(<RouterProvider router={router} />);
    expect(await screen.findByTestId("search-page")).toBeDefined();
  });

  test("should redirect to home page for unknown router", async () => {
    const router = createMemoryRouter(appRouter.routes, {
      initialEntries: ["/otra-ruta"],
    });
    render(<RouterProvider router={router} />);
    expect(screen.getByTestId("home-page")).toBeDefined();
  });
});

