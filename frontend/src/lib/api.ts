import type { Feedback, FeedbackDetail, User } from "@/data";
import { cache } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5181";

const READ_TIMEOUT = 10_000;

const FRESH: RequestInit = { cache: "no-store" };

const SEEDED: RequestInit = { next: { revalidate: 3600 } };

export function callApi(path: string, timeout: number, init: RequestInit) {
  return fetch(`${API_URL}${path}`, {
    ...init,
    signal: AbortSignal.timeout(timeout),
  });
}

async function read<T>(path: string, init: RequestInit): Promise<T> {
  const response = await callApi(path, READ_TIMEOUT, init);

  if (!response.ok) {
    throw new Error(`GET ${path} responded ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getFeedback = () => read<Feedback[]>("/api/feedback", FRESH);

export const getCurrentUser = () => read<User>("/api/me", SEEDED);

export const getFeedbackDetail = cache(async (id: number) => {
  const path = `/api/feedback/${id}`;
  const response = await callApi(path, READ_TIMEOUT, FRESH);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`GET ${path} responded ${response.status}`);
  }

  return response.json() as Promise<FeedbackDetail>;
});
