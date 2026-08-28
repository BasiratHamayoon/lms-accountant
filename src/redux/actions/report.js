import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../utils/axiosInstance'; 

export const fetchReportCards = createAsyncThunk(
  'reports/fetchCards',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/accounts/reports/fee-report');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cards');
    }
  }
);

export const fetchGraphData = createAsyncThunk(
  'reports/fetchGraph',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get('/accounts/reports/fee-expense-graph');
      return response.data.data.monthly;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch graph data');
    }
  }
);

export const fetchFeeReports = createAsyncThunk(
  'reports/fetchFees',
  async (limit = 20, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/accounts/reports/fee-records?limit=${limit}`);
      return response.data.data.records;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch fee reports');
    }
  }
);

export const fetchExpenseReports = createAsyncThunk(
  'reports/fetchExpenses',
  async (limit = 20, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/accounts/reports/expenses?limit=${limit}`);
      return response.data.data.expenses;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch expense reports');
    }
  }
);