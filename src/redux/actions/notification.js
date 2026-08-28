// src/redux/actions/notification.js
import api from '@utils/axiosInstance';
import { createAsyncThunk } from '@reduxjs/toolkit';

// BASE ROUTE: /api/v1/accounts/notifications

// 1. Fetch all notifications
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const {
        page = 1,
        limit = 10,
        search,
        type,
        priority,
        status,
        targetAudience,
        targetClass,
        sortBy,
        order
      } = params;

      const queryParams = new URLSearchParams();
      queryParams.append('page', page);
      queryParams.append('limit', limit);
      if (search) queryParams.append('search', search);
      if (type && type !== 'all') queryParams.append('type', type);
      if (priority && priority !== 'all') queryParams.append('priority', priority);
      if (status && status !== 'all') queryParams.append('status', status);
      if (targetAudience && targetAudience !== 'all') queryParams.append('targetAudience', targetAudience);
      if (targetClass && targetClass !== 'all') queryParams.append('targetClass', targetClass);
      if (sortBy) queryParams.append('sortBy', sortBy);
      if (order) queryParams.append('order', order);

      const response = await api.get(`/accounts/notifications?${queryParams.toString()}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch notifications'
      );
    }
  }
);

// 2. Fetch notification stats (FIXED)
export const fetchNotificationStats = createAsyncThunk(
  'notifications/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/accounts/notifications/stats');
      const data = response.data.data || {};

      console.log("Backend Stats Response:", data); // Check console to see what backend actually sends

      // DATA MAPPING:
      // We map potential backend key names to the specific names required by the Frontend Slice.
      // This handles cases where backend sends "total" instead of "totalNotifications"
      return {
        totalNotifications: data.totalNotifications || data.total || 0,
        publishedNotifications: data.publishedNotifications || data.published || 0,
        draftNotifications: data.draftNotifications || data.draft || 0,
        archivedNotifications: data.archivedNotifications || data.archived || 0,
        urgentNotifications: data.urgentNotifications || data.urgent || 0,
        highPriorityNotifications: data.highPriorityNotifications || data.highPriority || 0,
        unread: data.unread || 0
      };
    } catch (error) {
      console.error("Stats Error:", error);
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch notification stats'
      );
    }
  }
);

// 3. Fetch single notification by ID
export const fetchNotificationById = createAsyncThunk(
  'notifications/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/accounts/notifications/${id}`);
      return response.data.data?.notification || response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch notification'
      );
    }
  }
);

// 4. Create notification
export const createNotification = createAsyncThunk(
  'notifications/create',
  async (formData, { rejectWithValue }) => {
    try {
      const isFormData = formData instanceof FormData;
      const response = await api.post('/accounts/notifications', formData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {}
      });
      return response.data.data?.notification || response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create notification'
      );
    }
  }
);

// 5. Update notification
export const updateNotification = createAsyncThunk(
  'notifications/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const isFormData = data instanceof FormData;
      const response = await api.put(`/accounts/notifications/${id}`, data, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {}
      });
      return response.data.data?.notification || response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to update notification'
      );
    }
  }
);

// 6. Delete notification
export const deleteNotification = createAsyncThunk(
  'notifications/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/accounts/notifications/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete notification'
      );
    }
  }
);

// 7. Publish notification
export const publishNotification = createAsyncThunk(
  'notifications/publish',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/accounts/notifications/${id}/publish`);
      return response.data.data?.notification || response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to publish notification'
      );
    }
  }
);

// 8. Archive notification
export const archiveNotification = createAsyncThunk(
  'notifications/archive',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/accounts/notifications/${id}/archive`);
      return response.data.data?.notification || response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to archive notification'
      );
    }
  }
);