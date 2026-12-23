import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { postComment, removeEntry } from "./actions";
import { getCurrentUser, getFeedback, getFeedbackDetail } from "./api";

vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const TIMED_OUT = new DOMException("The API took too long", "TimeoutError");

let deadline: AbortController;
let waits: number[];

beforeEach(() => {
  deadline = new AbortController();
  waits = [];
  vi.spyOn(AbortSignal, "timeout").mockImplementation((wait) => {
    waits.push(wait);

    return deadline.signal;
  });
  vi.stubGlobal(
    "fetch",
    (_: string, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(TIMED_OUT));
      }),
  );
});

describe("an API that accepts the connection and never answers", () => {
  it.each([
    ["the board", () => getFeedback()],
    ["a request", () => getFeedbackDetail(4)],
    ["the viewer", () => getCurrentUser()],
    ["a post", () => postComment(4, "Still waiting")],
    ["a delete", () => removeEntry("comment", 4)],
  ])("fails %s once its time is up", async (_, call) => {
    const answer = call();

    deadline.abort();

    await expect(answer).rejects.toBe(TIMED_OUT);
  });

  it("lets a write wait longer than a read", async () => {
    const calls = [getFeedback(), removeEntry("comment", 4)];

    deadline.abort();
    await Promise.allSettled(calls);

    const [read, write] = waits;

    expect(write).toBeGreaterThan(read);
  });
});
