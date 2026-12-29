export const API_BASE_URL = (
  import.meta.env.DEV
    ? import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
    : "/api"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message: string, readonly status?: number, readonly code?: string) {
    super(message);
  }
}
const catalogueCache = new Map<
  string,
  { expires: number; response: Response }
>();
export async function apiFetch(input: RequestInfo | URL, init?: RequestInit) {
  const url = String(input);
  const cacheable =
    (!init?.method || init.method === "GET") &&
    !init?.signal &&
    /^.*\/rooms(?:\/[a-f0-9]{24})?$/.test(url);
  const cached = catalogueCache.get(url);
  if (cacheable && cached && cached.expires > Date.now())
    return cached.response.clone();
  if (init?.method && init.method !== "GET") catalogueCache.clear();
  const send = () => fetch(input, { ...init, signal: init?.signal || AbortSignal.timeout(20000) });
  let response: Response;
  try {
    // The server can be slow to wake up, so ask for rooms twice before saying they are unavailable.
    response = cacheable
      ? await send().then((first) => (first.status >= 500 ? send() : first), send)
      : await send();
  } catch (error) {
    if (init?.signal?.aborted) throw error;
    throw new ApiError("We couldn’t connect. Please try again.");
  }
  if (response.status === 401 && String(input).startsWith(API_BASE_URL + "/")) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  if (!response.ok) {
    const message = "Unable to complete your request. Please try again.";
    if (response.status >= 500) throw new ApiError(message, response.status);
    const data = await response.json().catch(() => null);
    const detail = data?.error || data?.message;
    throw new ApiError(typeof detail === "string" ? detail : message, response.status, data?.code);
  }
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new ApiError("Unable to complete your request. Please try again.");
  }
  if (cacheable) {
    if (catalogueCache.size > 30) catalogueCache.clear();
    catalogueCache.set(url, {
      expires: Date.now() + 20000,
      response: response.clone(),
    });
  }
  return response;
}
