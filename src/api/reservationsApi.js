const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Unable to reach reservation service.');
    error.status = response.status;
    error.fieldErrors = data.errors || {};
    throw error;
  }

  return data;
}

export function createReservation(payload) {
  return request('/reservations', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function adminLogin(credentials) {
  return request('/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

export function fetchAdminProfile(token) {
  return request('/admin/me', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function fetchAdminReservations(token, { search = '', date = '', status = 'all' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (date) params.set('date', date);
  if (status && status !== 'all') params.set('status', status);
  const qs = params.toString();

  return request(`/admin/reservations${qs ? `?${qs}` : ''}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

export function updateReservationStatus(token, reservationId, status) {
  return request(`/admin/reservations/${reservationId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });
}
