const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export type HealthState = "ready" | "unavailable";

export async function checkBackendHealth(
  signal?: AbortSignal,
): Promise<HealthState> {
  try {
    const requestInit: RequestInit = {
      method: "GET",
      headers: { Accept: "application/json" },
    };
    if (signal) requestInit.signal = signal;
    const response = await fetch(`${apiBaseUrl}/api/v1/health/ready`, {
      ...requestInit,
    });
    if (!response.ok) return "unavailable";
    const payload: unknown = await response.json();
    if (typeof payload !== "object" || payload === null || !("data" in payload))
      return "unavailable";
    const data = payload.data;
    if (typeof data !== "object" || data === null || !("status" in data))
      return "unavailable";
    return data.status === "ready" ? "ready" : "unavailable";
  } catch {
    return "unavailable";
  }
}
