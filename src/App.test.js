import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { movies, origin, pages } from "./site";
import photos from "./AppComponents/Photos/selected-rows.json";

function visit(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.scrollTo = jest.fn();
});

function expectPage(path) {
  expect(document.title).toBe(pages[path].title);
  expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
  expect(document.querySelector('link[rel="canonical"]').href).toBe(origin + path);
  expect(document.querySelector('meta[property="og:url"]').content).toBe(origin + path);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
}

test("metadata follows navigation between the portfolio, project and photography", async () => {
  visit("/");
  expectPage("/");
  fireEvent.click(screen.getByRole("link", { name: /MoviesDB case study/ }));
  await waitFor(() => expectPage(movies.path));
  fireEvent.click(screen.getAllByRole("link", { name: "Photography" })[0]);
  await waitFor(() => expectPage("/photo"));
  fireEvent.click(screen.getByRole("link", { name: "Software" }));
  await waitFor(() => expectPage("/"));
});

test("gallery starts with every photograph and keeps filters and keyboard controls", () => {
  visit("/photo?ref=search");
  expectPage("/photo");
  expect(screen.getAllByRole("figure")).toHaveLength(photos.length);
  fireEvent.click(screen.getByRole("button", { name: /^Wildlife/ }));
  expect(screen.getAllByRole("figure")).toHaveLength(
    photos.filter((p) => p.tags.includes("Wildlife")).length,
  );
  fireEvent.click(screen.getAllByRole("button", { name: /in full screen/ })[0]);
  const dialog = screen.getByRole("dialog");
  const original = dialog.getAttribute("aria-label");
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(dialog).not.toHaveAttribute("aria-label", original);
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("unknown routes do not claim the home canonical", () => {
  visit("/missing");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
  expect(document.querySelector('meta[name="robots"]').content).toMatch(/noindex/);
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
});
