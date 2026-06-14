import {
  DashboardData,
  Company,
  CompanyDetail,
  PipelineData,
  FollowUpItem,
  SDRMessages,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return res.json();
}

export const api = {
  getDashboard: () => fetchAPI<DashboardData>("/api/dashboard"),
  getCompanies: (params?: Record<string, string>) => {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    return fetchAPI<Company[]>(`/api/companies${qs}`);
  },
  getCompany: (id: number) => fetchAPI<CompanyDetail>(`/api/companies/${id}`),
  analyzeCompany: (id: number) =>
    fetchAPI<{ status: string }>(`/api/companies/${id}/analyze`, { method: "POST" }),
  getMessages: (id: number) =>
    fetchAPI<SDRMessages>(`/api/companies/${id}/messages`, { method: "POST" }),
  updateStatus: (id: number, status: string) =>
    fetchAPI<{ status: string }>(`/api/companies/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  getPipeline: () => fetchAPI<PipelineData>("/api/pipeline"),
  getFollowUp: () => fetchAPI<FollowUpItem[]>("/api/follow-up"),
  triggerScout: (city: string, segment: string) =>
    fetchAPI<{ companies_found: number }>("/api/scout", {
      method: "POST",
      body: JSON.stringify({ city, segment }),
    }),
};
