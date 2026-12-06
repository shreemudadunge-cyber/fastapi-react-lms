export const api = (path, options = {}) => {
  const token = localStorage.getItem('access_token');
  const headers = { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) };
  return fetch(`${import.meta.env.VITE_API_URL}${path}`, { ...options, headers });
};
