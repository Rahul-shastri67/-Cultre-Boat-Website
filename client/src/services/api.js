// Empty in local dev (Vite proxies /api). Set VITE_API_URL in production.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}/api${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    const e = new Error('Cannot reach the server. Check your connection and try again.');
    e.network = true;
    throw e;
  }
  let data = null;
  try { data = await res.json(); } catch { /* non-JSON */ }
  if (!res.ok) {
    const e = new Error(data?.message || `Request failed (${res.status})`);
    e.status = res.status;
    e.errors = data?.errors;
    throw e;
  }
  return data;
}

export const api = {
  projects: (params = {}) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v && v !== 'All')).toString();
    return request(`/projects${q ? `?${q}` : ''}`);
  },
  project: (slug) => request(`/projects/${encodeURIComponent(slug)}`),
  services: () => request('/services'),
  contactOptions: () => request('/contact/options'),
  sendContact: (body) => request('/contact', { method: 'POST', body: JSON.stringify(body) }),
};
