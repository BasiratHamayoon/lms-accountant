// src/redux/slices/notificationSlice.js
import { createSlice } from '@reduxjs/toolkit';
import {
  fetchNotifications,
  fetchNotificationById,
  createNotification,
  updateNotification,
  deleteNotification,
  publishNotification,
  archiveNotification,
  fetchNotificationStats
} from '../actions/notification';

const initialState = {
  notifications: [],
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
    totalPages: 0
  },
  selectedNotification: null,
  stats: {
    totalNotifications: 0,
    publishedNotifications: 0,
    draftNotifications: 0,
    archivedNotifications: 0,
    urgentNotifications: 0,
    highPriorityNotifications: 0,
    unread: 0
  },
  
  loading: false,
  statsLoading: false,
  createLoading: false,
  updateLoading: false,
  deleteLoading: false,
  publishLoading: false,
  archiveLoading: false,
  
  error: null,
  statsError: null,
  
  createSuccess: false,
  updateSuccess: false,
  deleteSuccess: false,
  publishSuccess: false,
  archiveSuccess: false
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
      state.statsError = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.createSuccess = false;
      state.updateSuccess = false;
      state.deleteSuccess = false;
      state.publishSuccess = false;
      state.archiveSuccess = false;
    },
    setSelectedNotification: (state, action) => {
      state.selectedNotification = action.payload;
    },
    clearSelectedNotification: (state) => {
      state.selectedNotification = null;
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },
    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
    },
    resetNotificationState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload;
        state.notifications = payload?.notifications || [];
        
        const paginationData = payload?.pagination;
        if (paginationData) {
          state.pagination = {
            total: paginationData.total || 0,
            page: paginationData.page || 1,
            limit: paginationData.limit || 10,
            pages: paginationData.pages || paginationData.totalPages || 0,
            totalPages: paginationData.totalPages || paginationData.pages || 0
          };
        }
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.notifications = [];
      })

      // Fetch By ID
      .addCase(fetchNotificationById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotificationById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedNotification = action.payload;
      })
      .addCase(fetchNotificationById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create
      .addCase(createNotification.pending, (state) => {
        state.createLoading = true;
        state.error = null;
        state.createSuccess = false;
      })
      .addCase(createNotification.fulfilled, (state, action) => {
        state.createLoading = false;
        state.createSuccess = true;
        if (action.payload) {
          state.notifications.unshift(action.payload);
          state.pagination.total += 1;
          state.pagination.totalPages = Math.ceil(state.pagination.total / state.pagination.limit);
          state.pagination.pages = state.pagination.totalPages;
        }
      })
      .addCase(createNotification.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
        state.createSuccess = false;
      })

      // Update
      .addCase(updateNotification.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
        state.updateSuccess = false;
      })
      .addCase(updateNotification.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.updateSuccess = true;
        if (action.payload) {
          const notificationId = action.payload._id || action.payload.id;
          const index = state.notifications.findIndex(
            n => (n._id || n.id) === notificationId
          );
          if (index !== -1) {
            state.notifications[index] = action.payload;
          }
          
          const selectedId = state.selectedNotification?._id || state.selectedNotification?.id;
          if (selectedId === notificationId) {
            state.selectedNotification = action.payload;
          }
        }
      })
      .addCase(updateNotification.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload;
        state.updateSuccess = false;
      })

      // Delete
      .addCase(deleteNotification.pending, (state) => {
        state.deleteLoading = true;
        state.error = null;
        state.deleteSuccess = false;
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.deleteSuccess = true;
        state.notifications = state.notifications.filter(
          n => (n._id || n.id) !== action.payload
        );
        state.pagination.total = Math.max(0, state.pagination.total - 1);
        state.pagination.totalPages = Math.ceil(state.pagination.total / state.pagination.limit) || 1;
        state.pagination.pages = state.pagination.totalPages;
        
        const selectedId = state.selectedNotification?._id || state.selectedNotification?.id;
        if (selectedId === action.payload) {
          state.selectedNotification = null;
        }
      })
      .addCase(deleteNotification.rejected, (state, action) => {
        state.deleteLoading = false;
        state.error = action.payload;
        state.deleteSuccess = false;
      })

      // Publish
      .addCase(publishNotification.pending, (state) => {
        state.publishLoading = true;
        state.error = null;
        state.publishSuccess = false;
      })
      .addCase(publishNotification.fulfilled, (state, action) => {
        state.publishLoading = false;
        state.publishSuccess = true;
        if (action.payload) {
          const notificationId = action.payload._id || action.payload.id;
          const index = state.notifications.findIndex(
            n => (n._id || n.id) === notificationId
          );
          if (index !== -1) {
            state.notifications[index] = action.payload;
          }
          
          const selectedId = state.selectedNotification?._id || state.selectedNotification?.id;
          if (selectedId === notificationId) {
            state.selectedNotification = action.payload;
          }
        }
      })
      .addCase(publishNotification.rejected, (state, action) => {
        state.publishLoading = false;
        state.error = action.payload;
        state.publishSuccess = false;
      })

      // Archive
      .addCase(archiveNotification.pending, (state) => {
        state.archiveLoading = true;
        state.error = null;
        state.archiveSuccess = false;
      })
      .addCase(archiveNotification.fulfilled, (state, action) => {
        state.archiveLoading = false;
        state.archiveSuccess = true;
        if (action.payload) {
          const notificationId = action.payload._id || action.payload.id;
          const index = state.notifications.findIndex(
            n => (n._id || n.id) === notificationId
          );
          if (index !== -1) {
            state.notifications[index] = action.payload;
          }
          
          const selectedId = state.selectedNotification?._id || state.selectedNotification?.id;
          if (selectedId === notificationId) {
            state.selectedNotification = action.payload;
          }
        }
      })
      .addCase(archiveNotification.rejected, (state, action) => {
        state.archiveLoading = false;
        state.error = action.payload;
        state.archiveSuccess = false;
      })

      // Stats
      .addCase(fetchNotificationStats.pending, (state) => {
        state.statsLoading = true;
        state.statsError = null;
      })
      .addCase(fetchNotificationStats.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = { ...initialState.stats, ...(action.payload || {}) };
      })
      .addCase(fetchNotificationStats.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsError = action.payload;
      });
  }
});

export const {
  clearErrors,
  clearError,
  clearSuccess,
  setSelectedNotification,
  clearSelectedNotification,
  setPage,
  setLimit,
  resetNotificationState,
} = notificationSlice.actions;

// Selectors
export const selectNotifications = (state) => state.notifications.notifications;
export const selectNotificationStats = (state) => state.notifications.stats;
export const selectNotificationLoading = (state) => state.notifications.loading;
export const selectSelectedNotification = (state) => state.notifications.selectedNotification;
export const selectPagination = (state) => state.notifications.pagination;

export default notificationSlice.reducer;