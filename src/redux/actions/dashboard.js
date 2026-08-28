
import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "@utils/axiosInstance";


export const getDashboardSummary = createAsyncThunk(
  "accounting/getDashboardSummary",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/accounts/dashboard/summary");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch dashboard summary"
      );
    }
  }
);


export const getFeeCollectionOverview = createAsyncThunk(
  "accounting/getFeeCollectionOverview",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { academicYear } = params;
      const queryParams = academicYear ? `?academicYear=${academicYear}` : "";
      const response = await axiosInstance.get(`/accounts/fees/overview${queryParams}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch fee collection overview"
      );
    }
  }
);


export const getExpenseOverview = createAsyncThunk(
  "accounting/getExpenseOverview",
  async (params = {}, { rejectWithValue }) => {
    try {
      const { year } = params;
      const queryParams = year ? `?year=${year}` : "";
      const response = await axiosInstance.get(`/accounts/expenses/overview${queryParams}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch expense overview"
      );
    }
  }
);