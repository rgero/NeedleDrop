import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";

import LandingPage from "@pages/LandingPage";

const loginWithGoogle = vi.hoisted(() => vi.fn());

vi.mock("@context/authentication/AuthenticationContext", () => ({
  useAuthenticationContext: () => ({ loginWithGoogle }),
}));

describe("LandingPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("passes the original route to Google OAuth", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/landing",
            state: {
              from: {
                pathname: "/vinyls/506",
                search: "?view=details",
                hash: "#plays",
              },
            },
          },
        ]}
      >
        <Routes>
          <Route path="/landing" element={<LandingPage />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(loginWithGoogle).toHaveBeenCalledWith(
      `${window.location.origin}/vinyls/506?view=details#plays`,
    );
  });
});
