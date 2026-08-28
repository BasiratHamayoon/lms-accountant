
import { createSlice } from "@reduxjs/toolkit";
import {
  getDashboardSummary,
  getFeeCollectionOverview,
  getExpenseOverview,
} from "../actions/dashboard";

const initialState = {
  
  dashboardSummary: {
    totalIncome: {
      monthly: 0,
      pendingDues: 0,
    },
    totalExpense: {
      monthly: 0,
      salary: 0,
    },
    monthlyCollection: {
      labels: [],
      data: [],
    },
  },

  
  feeCollectionOverview: {
    academicYear: "",
    monthlyCollection: {
      labels: [],
      data: [],
    },
    collectionByMethod: {
      labels: [],
      values: [],
    },
    classWiseCollection: [],
  },

  
  expenseOverview: {
    year: "",
    monthlyExpenses: {
      labels: [],
      data: [],
    },
    expensesByCategory: {
      labels: [],
      values: [],
    },
    recentExpenses: [],
  },

  
  loading: {
    summary: false,
    feeOverview: false,
    expenseOverview: false,
  },

  
  errors: {
    summary: null,
    feeOverview: null,
    expenseOverview: null,
  },

  lastUpdated: null,
};

const accountingSlice = createSlice({
  name: "accounting",
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.errors = {
        summary: null,
        feeOverview: null,
        expenseOverview: null,
      };
    },
    clearError: (state, action) => {
      const key = action.payload;
      if (state.errors[key] !== undefined) {
        state.errors[key] = null;
      }
    },
    resetDashboard: () => initialState,
  },
  extraReducers: (builder) => {
    
    builder
      .addCase(getDashboardSummary.pending, (state) => {
        state.loading.summary = true;
        state.errors.summary = null;
      })
      .addCase(getDashboardSummary.fulfilled, (state, action) => {
        state.loading.summary = false;
        state.dashboardSummary = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(getDashboardSummary.rejected, (state, action) => {
        state.loading.summary = false;
        state.errors.summary = action.payload;
      });

    
    builder
      .addCase(getFeeCollectionOverview.pending, (state) => {
        state.loading.feeOverview = true;
        state.errors.feeOverview = null;
      })
      .addCase(getFeeCollectionOverview.fulfilled, (state, action) => {
        state.loading.feeOverview = false;
        state.feeCollectionOverview = action.payload;
      })
      .addCase(getFeeCollectionOverview.rejected, (state, action) => {
        state.loading.feeOverview = false;
        state.errors.feeOverview = action.payload;
      });

    
    builder
      .addCase(getExpenseOverview.pending, (state) => {
        state.loading.expenseOverview = true;
        state.errors.expenseOverview = null;
      })
      .addCase(getExpenseOverview.fulfilled, (state, action) => {
        state.loading.expenseOverview = false;
        state.expenseOverview = action.payload;
      })
      .addCase(getExpenseOverview.rejected, (state, action) => {
        state.loading.expenseOverview = false;
        state.errors.expenseOverview = action.payload;
      });
  },
});

export const { clearErrors, clearError, resetDashboard } = accountingSlice.actions;
export default accountingSlice.reducer;