import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

// [S7] STEP 1 - centralized Axios instance targeting the Express API (port 5000)
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// [S8] STEP 2 - request interceptor: runs BEFORE every outgoing HTTP call and
// injects the JWT read from the Redux store (works outside React components too)
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    // Keep the space after "Bearer" or Express answers "jwt malformed"
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // mandatory: hand the modified config back to Axios
});

// [S8 Challenge 2] response interceptor: global auto-logout on HTTP 401.
// Guard clauses:
//  - skip the login endpoint itself (wrong credentials must NOT loop);
//  - only react if a token was actually attached (guests stay on /login).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const hadToken = Boolean(store.getState().auth.token);

    if (status === 401 && hadToken && !url.includes('/users/login')) {
      store.dispatch(logout()); // reset Redux + clear localStorage
      window.location.replace('/login'); // session expired -> back to login
    }
    return Promise.reject(error);
  }
);

export default api;
