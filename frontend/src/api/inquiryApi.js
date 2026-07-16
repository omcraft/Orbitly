const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function parseResponse(res) {
  let data = null;
  try {
    data = await res.json();
  } catch {
    // Non-JSON response (e.g. network-level failure page); leave data null.
  }
  if (!res.ok) {
    const error = new Error(data?.message || 'Something went wrong. Please try again.');
    error.status = res.status;
    error.errors = data?.errors || null;
    throw error;
  }
  return data;
}

export async function submitInquiry(payload) {
  const res = await fetch(`${API_URL}/inquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function fetchInquiries(params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null)
  );
  const query = new URLSearchParams(cleanParams).toString();
  const res = await fetch(`${API_URL}/inquiry${query ? `?${query}` : ''}`);
  return parseResponse(res);
}

export async function deleteInquiry(id) {
  const res = await fetch(`${API_URL}/inquiry/${id}`, { method: 'DELETE' });
  return parseResponse(res);
}
