import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/app/App.js";

function renderApp() {
  const router = createMemoryRouter([{ path: "*", element: <App /> }], {
    initialEntries: ["/"],
  });
  return render(<RouterProvider router={router} />);
}

describe("application shell", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows a loading state and then a healthy backend state", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ data: { status: "ready" } }),
      }),
    );
    renderApp();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Checking backend connection",
    );
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent("Backend is ready"),
    );
  });

  it("shows a safe unavailable state and allows retry", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValue(new Error("private network detail"));
    vi.stubGlobal("fetch", fetchMock);
    renderApp();
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(
        "Backend is unavailable",
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: "Check again" }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    expect(
      screen.queryByText("private network detail"),
    ).not.toBeInTheDocument();
  });
});
