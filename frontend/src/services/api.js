const API_BASE = '/api';

export function getStoredToken() {
  return localStorage.getItem('ws26_token') || '';
}

async function request(endpoint, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.error || 'Request failed');
    err.status = response.status;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request('/health'),
  getEvents: () => request('/events'),
  getEvent: (slug) => request(`/events/${encodeURIComponent(slug)}`),
  signup: (payload) =>
    request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  login: (payload) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  portalAuth: (payload) =>
    request('/auth/portal', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getMe: () => request('/auth/me'),
  getMyRegistrations: () => request('/registrations/mine'),
  createRegistration: (payload) =>
    request('/registrations', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  deleteRegistration: (id) =>
    request(`/registrations/${id}`, {
      method: 'DELETE'
    })
};
