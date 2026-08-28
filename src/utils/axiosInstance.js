import axios from 'axios';
import i18n from 'i18next';
import { 
  getAccessToken, 
  getRefreshToken, 
  removeTokens, 
  storeTokens 
} from '@utils/localstorageutil';
import { forceLogout } from '@redux/slice/authSlice';

let store = null;
let isRefreshing = false;
let failedQueue = [];

// ✅ Normalize language helper
const normalizeLanguage = (lang) => {
  if (!lang) return 'en';
  const base = lang.split('-')[0].split('_')[0].toLowerCase();
  if (base === 'ar') return 'ar';
  return 'en';
};

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
});

// ✅ Fixed Request interceptor
api.interceptors.request.use(
  config => {
    const token = getAccessToken();

    // ✅ Normalize before sending
    const rawLanguage = 
      i18n.language || 
      localStorage.getItem('i18nextLng') || 
      'en';
    const language = normalizeLanguage(rawLanguage);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    config.headers['Accept-Language'] = language;
    
    if (!config.params) {
      config.params = {};
    }
    config.params.lang = language;
    
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 || 
      originalRequest._retry ||
      originalRequest.url?.includes('/auth/refresh') ||
      originalRequest.url?.includes('/auth/login')
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch(err => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const refreshToken = getRefreshToken();
    
    if (!refreshToken) {
      isRefreshing = false;
      processQueue(new Error('No refresh token'), null);
      
      if (store) {
        store.dispatch(forceLogout());
      }
      return Promise.reject(error);
    }

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/refresh`,
        { refreshToken },
        { 
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      const responseData = data?.data || data;
      const newAccessToken = responseData?.accessToken || responseData?.access_token;
      const newRefreshToken = responseData?.refreshToken || responseData?.refresh_token || refreshToken;
      const adminData = 
        responseData?.adminData || 
        responseData?.accountantData ||
        responseData?.userData;
      
      if (!newAccessToken) {
        throw new Error('No access token in refresh response');
      }

      storeTokens({
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        adminData
      });

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      processQueue(null, newAccessToken);
      
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      removeTokens();
      
      if (store) {
        store.dispatch(forceLogout());
      }
      
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export const attachStore = storeInstance => {
  store = storeInstance;
};

export default api;