import type { Genre, Poster } from "../types";

const apiUrl = "/api";

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`, options);

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;
    throw new Error(body?.message ?? `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getPosters(): Promise<Poster[]> {
  return request<Poster[]>("/posters");
}

export function getPoster(id: string): Promise<Poster> {
  return request<Poster>(`/posters/${id}`);
}

export function getGenres(): Promise<Genre[]> {
  return request<Genre[]>("/genres");
}

export type LoginResponse = { accessToken: string };

export function login(email: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}
