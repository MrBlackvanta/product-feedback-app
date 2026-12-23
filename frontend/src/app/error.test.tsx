import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vite-plus/test";
import BoardError from "./error";

it("fetches the board again rather than redrawing the same failure", async () => {
  const retry = vi.fn();

  render(<BoardError unstable_retry={retry} />);
  await userEvent.click(screen.getByRole("button", { name: "Try Again" }));

  expect(retry).toHaveBeenCalledOnce();
});
