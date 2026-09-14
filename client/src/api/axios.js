import axios from 'axios';
import useAuthStore from '../store/authStore';
import { toast } from '../utils/toast';
import { getErrorMessage } from '../utils/errors';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

let refreshPromise = null;

api.interceptors.request.use(config => {
  if (config.skipAuth) {
    delete config.headers.Authorization;
    return config;
  }
  const storedAuth = localStorage.getItem('auth-storage');
  let persistedToken = null;
  try {
    persistedToken = storedAuth ? JSON.parse(storedAuth).state?.token : null;
  } catch {
    persistedToken = null;
  }
  const token = useAuthStore.getState().token || persistedToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const requestUrl = originalRequest?.url || '';
    const skipAuth = originalRequest?.skipAuth;
    const isAuthRequest = requestUrl.includes('/auth/login')
      || requestUrl.includes('/auth/register')
      || requestUrl.includes('/auth/refresh');

    // Only attempt token refresh when the user actually has a token stored
    const hasToken = !!useAuthStore.getState().token;

    if (error.response?.status === 401 && originalRequest && !skipAuth && !isAuthRequest && !originalRequest._retry && hasToken) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = useAuthStore.getState().refreshToken()
            .finally(() => {
              refreshPromise = null;
            });
        }
        await refreshPromise;
        const newToken = useAuthStore.getState().token;
        if (!newToken) throw new Error('Token refresh returned no access token');
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (err) {
        useAuthStore.getState().logout();
        return Promise.reject(err);
      }
    }
    if (!error.response || error.response.status >= 500) {
      toast.error(getErrorMessage(error, 'The service is temporarily unavailable.'));
    }
    return Promise.reject(error);
  }
);


export default api;
