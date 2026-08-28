import { createSlice } from '@reduxjs/toolkit';
import { 
  fetchReportCards, 
  fetchGraphData, 
  fetchFeeReports, 
  fetchExpenseReports 
} from '../actions/report';

const initialState = {
  cards: {
    totalFeeCollection: 0,
    totalExpense: 0,
    totalPendingFees: 0,
    netBalance: 0,
  },
  graphData: [],
  feeRecords: [],
  expenseRecords: [],
  loading: {
    cards: false,
    graph: false,
    fees: false,
    expenses: false
  },
  error: null,
};

const reportsSlice = createSlice({
  name: 'reports',
  initialState,
  reducers: {
    clearReportsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Report Cards
      .addCase(fetchReportCards.pending, (state) => {
        state.loading.cards = true;
        state.error = null;
      })
      .addCase(fetchReportCards.fulfilled, (state, action) => {
        state.loading.cards = false;
        state.cards = action.payload;
      })
      .addCase(fetchReportCards.rejected, (state, action) => {
        state.loading.cards = false;
        state.error = action.payload;
      })
      // Graph Data
      .addCase(fetchGraphData.pending, (state) => {
        state.loading.graph = true;
      })
      .addCase(fetchGraphData.fulfilled, (state, action) => {
        state.loading.graph = false;
        state.graphData = action.payload;
      })
      .addCase(fetchGraphData.rejected, (state, action) => {
        state.loading.graph = false;
        state.error = action.payload;
      })
      // Fee Reports
      .addCase(fetchFeeReports.pending, (state) => {
        state.loading.fees = true;
      })
      .addCase(fetchFeeReports.fulfilled, (state, action) => {
        state.loading.fees = false;
        state.feeRecords = action.payload;
      })
      .addCase(fetchFeeReports.rejected, (state, action) => {
        state.loading.fees = false;
        state.error = action.payload;
      })
      // Expense Reports
      .addCase(fetchExpenseReports.pending, (state) => {
        state.loading.expenses = true;
      })
      .addCase(fetchExpenseReports.fulfilled, (state, action) => {
        state.loading.expenses = false;
        state.expenseRecords = action.payload;
      })
      .addCase(fetchExpenseReports.rejected, (state, action) => {
        state.loading.expenses = false;
        state.error = action.payload;
      });
  },
});

export const { clearReportsError } = reportsSlice.actions;
export default reportsSlice.reducer;