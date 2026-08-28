import api from '@utils/axiosInstance';

export const fetchProfile = () => api.get('/accounts/settings/profile');

export const updateProfile = body => {
  return api.patch('/accounts/settings/profile', body);
};

export const changePassword = body => api.patch('/accountant/settings/change-password', body);
export const changeEmail = body => api.patch('/accountant/settings/change-email', body);