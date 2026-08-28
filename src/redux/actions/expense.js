import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/axiosInstance";
import { toast } from "sonner";

export const fetchExpenses = createAsyncThunk(
  "expenses/fetchExpenses",
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get("/accounts/expenses", { params });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch expenses");
    }
  }
);

export const fetchExpenseDetails = createAsyncThunk(
  "expenses/fetchExpenseDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/accounts/expenses/${id}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch expense details");
    }
  }
);

export const createExpense = createAsyncThunk(
  "expenses/createExpense",
  async (expenseData, { rejectWithValue }) => {
    try {
      const response = await api.post("/accounts/expenses", expenseData);
      toast.success("Expense added successfully");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create expense");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const updateExpense = createAsyncThunk(
  "expenses/updateExpense",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/accounts/expenses/${id}`, data);
      toast.success("Expense updated successfully");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update expense");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const deleteExpense = createAsyncThunk(
  "expenses/deleteExpense",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/accounts/expenses/${id}`);
      toast.success("Expense deleted successfully");
      return id;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete expense");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const fetchExpenseStats = createAsyncThunk(
  "expenses/fetchExpenseStats",
  async (params, { rejectWithValue }) => {
    try {
      const response = await api.get("/accounts/expenses-stats", { params });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch stats");
    }
  }
);

export const fetchExpenseCategories = createAsyncThunk(
  "expenses/fetchExpenseCategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/accounts/expense-categories");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch categories");
    }
  }
);

export const processExpense = createAsyncThunk(
  "expenses/processExpense",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/accounts/expenses/${id}/process`, data);
      toast.success(`Expense ${data.status} successfully`);
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to process expense");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

export const createRecurringExpenses = createAsyncThunk(
  "expenses/createRecurringExpenses",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post("/accounts/expenses/recurring");
      toast.success("Recurring expenses processed");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to process recurring expenses");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);