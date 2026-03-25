const API_BASE = "https://api.aicoachtools.com/api/v2";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("autometa_token");
}

export function setToken(token: string) {
  localStorage.setItem("autometa_token", token);
}

export function clearToken() {
  localStorage.removeItem("autometa_token");
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (res.status === 401) {
    clearToken();
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Request failed");
  return data as T;
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export const auth = {
  sendOtp: (email: string) =>
    request<{ success: boolean }>("/auth/send-otp", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  verifyOtp: (email: string, code: string) =>
    request<{ token: string; user: { id: string; email: string } }>("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    }),

  me: () =>
    request<{
      user: { id: string; email: string };
      subscription: { plan: string; expires_at: string } | null;
      usage: { month: string; count: number; limit: number | null };
    }>("/auth/me"),

  logout: () => request<{ success: boolean }>("/auth/logout", { method: "POST" }),
};

// ─── SRT ─────────────────────────────────────────────────────────────────────

export type SrtStyle = "natural" | "gaming" | "formal" | "casual";
export type SrtLanguage = "vi" | "en" | "zh" | "ko" | "ja" | "th" | "id";

export interface TranslateInput {
  content: string;
  sourceLang: SrtLanguage | "auto";
  targetLang: SrtLanguage;
  style: SrtStyle;
  customTerms?: string;
  filterSensitive?: boolean;
}

export interface TranslateOutput {
  srt: string;
  blockCount: number;
  charCount: number;
  usage: { count: number; limit: number | null };
}

export const srt = {
  translate: (input: TranslateInput) =>
    request<TranslateOutput>("/srt/translate", {
      method: "POST",
      body: JSON.stringify(input),
    }),
};
