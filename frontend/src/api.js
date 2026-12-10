import axios from 'axios';

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Session (token) expire ho jaye to logout karke login page par bhejo
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('token')) {
      const role = localStorage.getItem('role');
      auth.clear();
      window.location.href = role === 'admin' ? '/admin/login' : '/user/login';
    }
    return Promise.reject(err);
  }
);

export const auth = {
  save(token, role) { localStorage.setItem('token', token); localStorage.setItem('role', role); },
  clear() { localStorage.removeItem('token'); localStorage.removeItem('role'); },
  role() { return localStorage.getItem('token') ? localStorage.getItem('role') : null; },
};

export const errMsg = (e) => e.response?.data?.message || 'Something went wrong. Please try again.';

export default api;
