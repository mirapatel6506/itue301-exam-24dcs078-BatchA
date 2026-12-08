
const API_URL = import.meta.env.VITE_API_URL;

export async function api(
  path,
  { token, method = 'GET', body } = {}
) {
  if (!API_URL) {
    throw new Error('API URL is not configured. Check your .env file.');
  }

  const res = await fetch(`${API_URL}/api/v1${path}`, {
    method,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && {
        Authorization: `Bearer ${token}`
      })
    },
    ...(body && { body: JSON.stringify(body) })
  });

  // Handle empty responses safely
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = data.message || data.error || 'Something went wrong';

    throw Object.assign(
      new Error(Array.isArray(message) ? message.join(', ') : message),
      { status: res.status }
    );
  }

  return data;
}
