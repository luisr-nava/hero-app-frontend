import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { HomePage } from "./HomePage";
import { MemoryRouter } from "react-router";
import { usePaginateHero } from "@/heroes/hooks/usePaginateHero";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";

vi.mock("@/heroes/hooks/usePaginateHero");

const mockUsePaginationHero = vi.mocked(usePaginateHero);

mockUsePaginationHero.mockReturnValue({
  data: [],
  isLoading: false,
  isError: false,
  isSuccess: true,
} as unknown as ReturnType<typeof usePaginateHero>);

const queryClient = new QueryClient();
const renderHomePage = (initialEntries: string[] = ["/"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <FavoriteHeroProvider>
        <QueryClientProvider client={queryClient}>
          <HomePage />
        </QueryClientProvider>
      </FavoriteHeroProvider>
    </MemoryRouter>,
  );
};
describe("HomePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  test("should render HomePage with default values", () => {
    const { container } = renderHomePage();

    expect(container).toMatchSnapshot();
  });

  test("should call usePaginationHero with default values", () => {
    renderHomePage();
    expect(mockUsePaginationHero).toHaveBeenCalledWith({
      category: "all",
      limit: "6",
      page: "1",
    });
  });

  test("should call usePaginationHero with query params", () => {
    renderHomePage(["/?page=2&limit=10&category=villains"]);
    expect(mockUsePaginationHero).toHaveBeenCalledWith({
      category: "villains",
      limit: "10",
      page: "2",
    });
  });

  test("should call usePaginationHero with default page and same limit on tab click ", () => {
    renderHomePage(["/?tabs=favorites&page=2&limit=10"]);
    // const [allTabs, favoriteTab, heroesTabs, villainsTabs] = screen.getAllByRole("tab");
    const [, , , villainsTabs] = screen.getAllByRole("tab");
    // screen.debug(villainsTabs);

    fireEvent.click(villainsTabs);

    expect(mockUsePaginationHero).toHaveBeenCalledWith({
      category: "villain",
      limit: "10",
      page: "1",
    });
  });
});

