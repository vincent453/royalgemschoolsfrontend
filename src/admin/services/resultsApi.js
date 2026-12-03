const API_BASE = (
  import.meta.env.VITE_API_URL ?? "https://royalgemschoolsbackend.vercel.app"
).replace(/\/+$/, "");

export const RESULTS_API = `${API_BASE}/api/results`;
