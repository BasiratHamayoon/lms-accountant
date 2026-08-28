import { createSlice } from "@reduxjs/toolkit";
import {
  fetchExpenses,
  fetchExpenseDetails,
  createExpense,
  updateExpense,
  deleteExpense,
  fetchExpenseStats,
  fetchExpenseCategories,
  processExpense,
  createRecurringExpenses
} from "../actions/expense";

const initialState = {
  expenses: [],
  currentExpense: null,
  categories: [],
  stats: {
    totalExpenses: 0,
    totalAmount: 0,
    averageExpense: 0,
    statusBreakdown: []
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalExpenses: 0,
    limit: 10
  },
  loading: false,
  error: null,
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
    },
    clearCurrentExpense: (state) => {
      state.currentExpense = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExpenses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload.expenses;
        state.pagination = action.payload.pagination;
        if (action.payload.summary) {
          state.stats.totalAmount = action.payload.summary.totalAmount;
          state.stats.totalExpenses = action.payload.summary.count;
        }
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchExpenseDetails.fulfilled, (state, action) => {
        state.currentExpense = action.payload;
      })
      .addCase(createExpense.fulfilled, (state, action) => {
        state.expenses.unshift(action.payload);
        state.stats.totalExpenses += 1;
        state.stats.totalAmount += action.payload.amount;
      })
      .addCase(updateExpense.fulfilled, (state, action) => {
        const index = state.expenses.findIndex((e) => e.id === action.payload.id || e._id === action.payload.id);
        if (index !== -1) {
          state.expenses[index] = { ...state.expenses[index], ...action.payload };
        }
        if (state.currentExpense && (state.currentExpense.id === action.payload.id || state.currentExpense._id === action.payload.id)) {
            state.currentExpense = { ...state.currentExpense, ...action.payload };
        }
      })
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter((e) => e.id !== action.payload && e._id !== action.payload);
        state.stats.totalExpenses -= 1;
      })
      .addCase(fetchExpenseStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      .addCase(fetchExpenseCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(processExpense.fulfilled, (state, action) => {
        const index = state.expenses.findIndex((e) => e.id === action.payload.id || e._id === action.payload.id);
        if (index !== -1) {
          state.expenses[index].status = action.payload.status;
        }
        if (state.currentExpense && (state.currentExpense.id === action.payload.id || state.currentExpense._id === action.payload.id)) {
            state.currentExpense.status = action.payload.status;
        }
      })
      .addCase(createRecurringExpenses.fulfilled, (state, action) => {
        if (action.payload.created > 0) {
           // Typically requires refetch to show new items, or we could push details if API returns them
        }
      });
  },
});

export const { clearErrors, clearCurrentExpense } = expenseSlice.actions;
export default expenseSlice.reducer;