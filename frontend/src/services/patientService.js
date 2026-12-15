const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const PATIENTS_ENDPOINT = `${API_BASE_URL}/api/patients`;

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function handleResponse(response) {
  let data = null;
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    data = await response.json();
  }

  if (!response.ok) {
    const message =
      (data && data.message) || `Request failed with status ${response.status}`;
    const fieldErrors = (data && data.fieldErrors) || {};
    throw new ApiError(message, response.status, fieldErrors);
  }

  return data;
}

export async function fetchPatients(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search && filters.search.trim()) params.append('search', filters.search.trim());
  if (filters.ward) params.append('ward', filters.ward);
  if (filters.department) params.append('department', filters.department);
  if (filters.doctor) params.append('doctor', filters.doctor);
  if (filters.status) params.append('status', filters.status);

  const query = params.toString();
  const url = query ? `${PATIENTS_ENDPOINT}?${query}` : PATIENTS_ENDPOINT;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function fetchAdmissionStats() {
  const response = await fetch(`${PATIENTS_ENDPOINT}/stats`);
  return handleResponse(response);
}

export async function fetchHospitalOptions() {
  const response = await fetch(`${PATIENTS_ENDPOINT}/options`);
  return handleResponse(response);
}

export async function createPatient(payload) {
  const response = await fetch(PATIENTS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updatePatient(id, payload) {
  const response = await fetch(`${PATIENTS_ENDPOINT}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deletePatient(id) {
  const response = await fetch(`${PATIENTS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

export async function dischargePatient(id) {
  const response = await fetch(`${PATIENTS_ENDPOINT}/${id}/discharge`, {
    method: 'PATCH',
  });
  return handleResponse(response);
}
