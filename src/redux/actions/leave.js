import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../utils/axiosInstance';

const ACCOUNTANT_LEAVE_URL = '/accounts';

export const accountantApplyLeave = createAsyncThunk(
  'leave/accountantApplyLeave',
  async (leaveData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`${ACCOUNTANT_LEAVE_URL}/leave-apply`, leaveData);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to apply leave';
      return rejectWithValue(message);
    }
  }
);

export const accountantGetMyLeaves = createAsyncThunk(
  'leave/accountantGetMyLeaves',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 1, limit = 10, status, leaveType, search } = params;
      
      const queryParams = new URLSearchParams();
      queryParams.append('page', page);
      queryParams.append('limit', limit);
      if (status && status !== 'all') queryParams.append('status', status);
      if (leaveType && leaveType !== 'all') queryParams.append('leaveType', leaveType);
      if (search) queryParams.append('search', search);

      const response = await axiosInstance.get(
        `${ACCOUNTANT_LEAVE_URL}/my-leaves?${queryParams.toString()}`
      );
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch leaves';
      return rejectWithValue(message);
    }
  }
);

export const accountantGetMyQuota = createAsyncThunk(
  'leave/accountantGetMyQuota',
  async (academicYear, { rejectWithValue }) => {
    try {
      const queryParams = academicYear ? `?academicYear=${academicYear}` : '';
      const response = await axiosInstance.get(`${ACCOUNTANT_LEAVE_URL}/my-quota${queryParams}`);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch quota';
      return rejectWithValue(message);
    }
  }
);

export const accountantGetLeaveDetails = createAsyncThunk(
  'leave/accountantGetLeaveDetails',
  async (leaveId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ACCOUNTANT_LEAVE_URL}/leave-details/${leaveId}`);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch leave details';
      return rejectWithValue(message);
    }
  }
);

export const accountantCancelLeave = createAsyncThunk(
  'leave/accountantCancelLeave',
  async (leaveId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`${ACCOUNTANT_LEAVE_URL}/leave-cancel/${leaveId}`);
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Failed to cancel leave';
      return rejectWithValue(message);
    }
  }
);

export const fetchAccountantLeavePageData = createAsyncThunk(
  'leave/fetchAccountantLeavePageData',
  async (_, { dispatch }) => {
    await Promise.all([
      dispatch(accountantGetMyLeaves({ page: 1, limit: 10 })),
      dispatch(accountantGetMyQuota()),
    ]);
    return true;
  }
);

export const refreshAccountantLeaves = createAsyncThunk(
  'leave/refreshAccountantLeaves',
  async (_, { dispatch, getState }) => {
    const { leave } = getState();
    const { myLeavesFilters, myLeavesPagination } = leave;
    
    await dispatch(
      accountantGetMyLeaves({
        page: myLeavesPagination.page,
        limit: myLeavesPagination.limit,
        ...myLeavesFilters,
      })
    );
    return true;
  }
);