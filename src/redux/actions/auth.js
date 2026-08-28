import api from '@utils/axiosInstance';

export const login = data => api.post('/user/login', data);

export const forgotPasswordApi = data => api.post('/user/forgot-password', data);

export const resetPasswordApi = data => api.post('/user/reset-password', data);