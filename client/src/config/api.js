const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';

export const API_BASE_URL = rawApiBaseUrl.replace(/\/$/, '');
export const ANALYSIS_TIMEOUT_MS = 180000;

export function apiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}
