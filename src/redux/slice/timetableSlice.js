import { createSlice } from '@reduxjs/toolkit';
import {
  fetchTimetables,
  fetchTimetableById,
  createTimetable,
  updateTimetable,
  deleteTimetable,
  fetchTimetableStats,
  fetchTimetableByClassChart,
  fetchTimetableStatusChart,
  fetchTimetableOptions,
  fetchTimetableByClass
} from '../actions/timetable';

const initialState = {
  timetables: [],
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 0
  },
  selectedTimetable: null,
  classTimetable: null,
  stats: {
    totalTimetables: 0,
    activeTimetables: 0,
    inactiveTimetables: 0,
    totalScheduleEntries: 0,
    classesWithTimetables: 0,
    averageEntriesPerTimetable: 0
  },
  byClassChart: [],
  statusChart: [],
  timetableOptions: [],
  loading: false,
  statsLoading: false,
  chartLoading: false,
  optionsLoading: false,
  createLoading: false,
  updateLoading: false,
  deleteLoading: false,
  error: null,
  statsError: null,
  chartError: null,
  createSuccess: false,
  updateSuccess: false,
  deleteSuccess: false
};

const timetableSlice = createSlice({
  name: 'timetables',
  initialState,
  reducers: {
    clearErrors: (state) => {
      state.error = null;
      state.statsError = null;
      state.chartError = null;
    },
    clearSuccess: (state) => {
      state.createSuccess = false;
      state.updateSuccess = false;
      state.deleteSuccess = false;
    },
    setSelectedTimetable: (state, action) => {
      state.selectedTimetable = action.payload;
    },
    clearSelectedTimetable: (state) => {
      state.selectedTimetable = null;
    },
    clearClassTimetable: (state) => {
      state.classTimetable = null;
    },
    resetTimetableState: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTimetables.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTimetables.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload;
        state.timetables = payload?.timetables || [];
        state.pagination = payload?.pagination || initialState.pagination;
      })
      .addCase(fetchTimetables.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.timetables = [];
      })

      .addCase(fetchTimetableById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTimetableById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTimetable = action.payload;
      })
      .addCase(fetchTimetableById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createTimetable.pending, (state) => {
        state.createLoading = true;
        state.error = null;
        state.createSuccess = false;
      })
      .addCase(createTimetable.fulfilled, (state, action) => {
        state.createLoading = false;
        state.createSuccess = true;
        if (action.payload) {
          state.timetables.unshift(action.payload);
          state.pagination.total += 1;
        }
      })
      .addCase(createTimetable.rejected, (state, action) => {
        state.createLoading = false;
        state.error = action.payload;
        state.createSuccess = false;
      })

      .addCase(updateTimetable.pending, (state) => {
        state.updateLoading = true;
        state.error = null;
        state.updateSuccess = false;
      })
      .addCase(updateTimetable.fulfilled, (state, action) => {
        state.updateLoading = false;
        state.updateSuccess = true;
        if (action.payload) {
          const index = state.timetables.findIndex(t => t._id === action.payload._id);
          if (index !== -1) {
            state.timetables[index] = action.payload;
          }
          if (state.selectedTimetable?._id === action.payload._id) {
            state.selectedTimetable = action.payload;
          }
        }
      })
      .addCase(updateTimetable.rejected, (state, action) => {
        state.updateLoading = false;
        state.error = action.payload;
        state.updateSuccess = false;
      })
      .addCase(deleteTimetable.pending, (state) => {
        state.deleteLoading = true;
        state.error = null;
        state.deleteSuccess = false;
      })
      .addCase(deleteTimetable.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.deleteSuccess = true;
        state.timetables = state.timetables.filter(t => t._id !== action.payload);
        state.pagination.total = Math.max(0, state.pagination.total - 1);
        if (state.selectedTimetable?._id === action.payload) {
          state.selectedTimetable = null;
        }
      })
      .addCase(deleteTimetable.rejected, (state, action) => {
        state.deleteLoading = false;
        state.error = action.payload;
        state.deleteSuccess = false;
      })
      .addCase(fetchTimetableStats.pending, (state) => {
        state.statsLoading = true;
        state.statsError = null;
      })
      .addCase(fetchTimetableStats.fulfilled, (state, action) => {
        state.statsLoading = false;
        state.stats = { ...initialState.stats, ...(action.payload || {}) };
      })
      .addCase(fetchTimetableStats.rejected, (state, action) => {
        state.statsLoading = false;
        state.statsError = action.payload;
      })
      .addCase(fetchTimetableByClassChart.pending, (state) => {
        state.chartLoading = true;
        state.chartError = null;
      })
      .addCase(fetchTimetableByClassChart.fulfilled, (state, action) => {
        state.chartLoading = false;
        state.byClassChart = action.payload || [];
      })
      .addCase(fetchTimetableByClassChart.rejected, (state, action) => {
        state.chartLoading = false;
        state.chartError = action.payload;
        state.byClassChart = [];
      })

      .addCase(fetchTimetableStatusChart.pending, (state) => {
        state.chartLoading = true;
        state.chartError = null;
      })
      .addCase(fetchTimetableStatusChart.fulfilled, (state, action) => {
        state.chartLoading = false;
        state.statusChart = action.payload || [];
      })
      .addCase(fetchTimetableStatusChart.rejected, (state, action) => {
        state.chartLoading = false;
        state.chartError = action.payload;
        state.statusChart = [];
      })

      .addCase(fetchTimetableOptions.pending, (state) => {
        state.optionsLoading = true;
      })
      .addCase(fetchTimetableOptions.fulfilled, (state, action) => {
        state.optionsLoading = false;
        state.timetableOptions = action.payload || [];
      })
      .addCase(fetchTimetableOptions.rejected, (state) => {
        state.optionsLoading = false;
        state.timetableOptions = [];
      })

      .addCase(fetchTimetableByClass.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTimetableByClass.fulfilled, (state, action) => {
        state.loading = false;
        state.classTimetable = action.payload;
      })
      .addCase(fetchTimetableByClass.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.classTimetable = null;
      });
  }
});

export const {
  clearErrors,
  clearSuccess,
  setSelectedTimetable,
  clearSelectedTimetable,
  clearClassTimetable,
  resetTimetableState
} = timetableSlice.actions;

export default timetableSlice.reducer;