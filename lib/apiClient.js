import { useAuthStore } from "@/store/authStore";

const getBaseUrl = () => {
  if (typeof window !== "undefined") return "";
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
};

/**
 * Fetch wrapper that sets sessionExpired in auth store on 401.
 * Use for authenticated API calls so the session-expired dialog is shown.
 */
export async function authFetch(url, options = {}) {
  const res = await fetch(url.startsWith("http") ? url : `${getBaseUrl()}${url}`, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (res.status === 401 && typeof window !== "undefined") {
    useAuthStore.getState().setSessionExpired(true);
  }
  return res;
}
