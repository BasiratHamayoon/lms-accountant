import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getFeeStructuresListAPI,
  createFeeStructureAPI,
  getFeeStructureDetailsAPI,
  updateFeeStructureAPI,
  deleteFeeStructureAPI,
  getStudentFeesListAPI,
  assignFeeStructureAPI,
  getStudentFeeDetailsAPI,
  recordFeePaymentAPI,
  addFeeDiscountAPI,
  getFeeStatsAPI,
  getFeeCollectionChartAPI,
  getFeeStatusChartAPI,
  getStudentListAPI,
  getClassOptionsAPI, // Added class options API
} from '../actions/fees';

const initialState = {
  // Fee Structures
  feeStructures: [],
  currentFeeStructure: null,
  feeStructuresPagination: {
    totalStructures: 0,
    currentPage: 1,
    totalPages: 0,
    limit: 10,
  },

  // Student Fees
  studentFees: [],
  currentStudentFee: null,
  studentFeesPagination: {
    totalStudentFees: 0,
    currentPage: 1,
    totalPages: 0,
    limit: 10,
  },

  // Student Options (for dropdowns)
  studentOptions: [],
  studentOptionsLoading: false,
  studentOptionsPagination: {
    total: 0,
    currentPage: 1,
    totalPages: 0,
    limit: 20,
  },

  // Class Options (for dropdowns) - NEW
  classOptions: [],
  classOptionsLoading: false,
  classOptionsPagination: {
    total: 0,
    currentPage: 1,
    totalPages: 0,
    limit: 50,
  },

  // Stats & Charts
  feeStats: null,
  feeCollectionChartData: [],
  feeStatusChartData: [],

  // Loading states
  loading: {
    list: false,
    stats: false,
    charts: false,
    details: false,
    action: false,
  },

  error: null,
  success: false,
};

// ============ FEE STRUCTURES THUNKS ============

export const getFeeStructuresList = createAsyncThunk(
  'fees/getFeeStructuresList',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getFeeStructuresListAPI(queryParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createFeeStructure = createAsyncThunk(
  'fees/createFeeStructure',
  async (feeStructureData, { rejectWithValue }) => {
    try {
      const response = await createFeeStructureAPI(feeStructureData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const getFeeStructureDetails = createAsyncThunk(
  'fees/getFeeStructureDetails',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getFeeStructureDetailsAPI(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateFeeStructure = createAsyncThunk(
  'fees/updateFeeStructure',
  async ({ id, feeStructureData }, { rejectWithValue }) => {
    try {
      const response = await updateFeeStructureAPI(id, feeStructureData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteFeeStructure = createAsyncThunk(
  'fees/deleteFeeStructure',
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteFeeStructureAPI(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ============ STUDENT FEES THUNKS ============

export const getStudentFeesList = createAsyncThunk(
  'fees/getStudentFeesList',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getStudentFeesListAPI(queryParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const assignFeeStructure = createAsyncThunk(
  'fees/assignFeeStructure',
  async (assignmentData, { rejectWithValue }) => {
    try {
      const response = await assignFeeStructureAPI(assignmentData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const getStudentFeeDetails = createAsyncThunk(
  'fees/getStudentFeeDetails',
  async (id, { rejectWithValue }) => {
    try {
      const response = await getStudentFeeDetailsAPI(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const recordFeePayment = createAsyncThunk(
  'fees/recordFeePayment',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await recordFeePaymentAPI(paymentData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const addFeeDiscount = createAsyncThunk(
  'fees/addFeeDiscount',
  async ({ id, discountData }, { rejectWithValue }) => {
    try {
      const response = await addFeeDiscountAPI(id, discountData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ============ STATS & CHARTS THUNKS ============

export const getFeeStats = createAsyncThunk(
  'fees/getFeeStats',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getFeeStatsAPI(queryParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const getFeeCollectionChart = createAsyncThunk(
  'fees/getFeeCollectionChart',
  async (year, { rejectWithValue }) => {
    try {
      const response = await getFeeCollectionChartAPI(year);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const getFeeStatusChart = createAsyncThunk(
  'fees/getFeeStatusChart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getFeeStatusChartAPI();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ============ STUDENT OPTIONS THUNK ============

export const getStudentOptions = createAsyncThunk(
  'fees/getStudentOptions',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getStudentListAPI(queryParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ============ CLASS OPTIONS THUNK ============
export const getClassOptions = createAsyncThunk(
  'fees/getClassOptions',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getClassOptionsAPI(queryParams);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// ============ SLICE ============

const feeSlice = createSlice({
  name: 'fees',
  initialState,
  reducers: {
    resetFeeState: (state) => {
      state.loading = { list: false, stats: false, charts: false, details: false, action: false };
      state.error = null;
      state.success = false;
      state.feeCollectionChartData = [];
      state.feeStatusChartData = [];
      state.feeStructuresPagination = { ...initialState.feeStructuresPagination };
      state.studentFeesPagination = { ...initialState.studentFeesPagination };
    },
    clearCurrentFeeStructure: (state) => {
      state.currentFeeStructure = null;
    },
    clearCurrentStudentFee: (state) => {
      state.currentStudentFee = null;
    },
    clearStudentOptions: (state) => {
      state.studentOptions = [];
      state.studentOptionsPagination = { ...initialState.studentOptionsPagination };
    },
    clearClassOptions: (state) => {
      state.classOptions = [];
      state.classOptionsPagination = { ...initialState.classOptionsPagination };
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // ============ FEE STRUCTURES LIST ============
      .addCase(getFeeStructuresList.pending, (state) => {
        state.loading.list = true;
        state.error = null;
      })
      .addCase(getFeeStructuresList.fulfilled, (state, action) => {
        state.loading.list = false;
        state.feeStructures = action.payload.data?.feeStructures || [];
        state.feeStructuresPagination = action.payload.data?.pagination || initialState.feeStructuresPagination;
        state.success = true;
      })
      .addCase(getFeeStructuresList.rejected, (state, action) => {
        state.loading.list = false;
        state.error = action.payload;
      })

      // ============ CREATE FEE STRUCTURE ============
      .addCase(createFeeStructure.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(createFeeStructure.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(createFeeStructure.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ FEE STRUCTURE DETAILS ============
      .addCase(getFeeStructureDetails.pending, (state) => {
        state.loading.details = true;
        state.error = null;
      })
      .addCase(getFeeStructureDetails.fulfilled, (state, action) => {
        state.loading.details = false;
        state.currentFeeStructure = action.payload.data;
        state.success = true;
      })
      .addCase(getFeeStructureDetails.rejected, (state, action) => {
        state.loading.details = false;
        state.error = action.payload;
      })

      // ============ UPDATE FEE STRUCTURE ============
      .addCase(updateFeeStructure.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(updateFeeStructure.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(updateFeeStructure.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ DELETE FEE STRUCTURE ============
      .addCase(deleteFeeStructure.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(deleteFeeStructure.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(deleteFeeStructure.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ STUDENT FEES LIST ============
      .addCase(getStudentFeesList.pending, (state) => {
        state.loading.list = true;
        state.error = null;
      })
      .addCase(getStudentFeesList.fulfilled, (state, action) => {
        state.loading.list = false;
        state.studentFees = action.payload.data?.studentFees || [];
        state.studentFeesPagination = action.payload.data?.pagination || initialState.studentFeesPagination;
        state.success = true;
      })
      .addCase(getStudentFeesList.rejected, (state, action) => {
        state.loading.list = false;
        state.error = action.payload;
      })

      // ============ ASSIGN FEE STRUCTURE ============
      .addCase(assignFeeStructure.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(assignFeeStructure.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(assignFeeStructure.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ STUDENT FEE DETAILS ============
      .addCase(getStudentFeeDetails.pending, (state) => {
        state.loading.details = true;
        state.error = null;
      })
      .addCase(getStudentFeeDetails.fulfilled, (state, action) => {
        state.loading.details = false;
        state.currentStudentFee = action.payload.data;
        state.success = true;
      })
      .addCase(getStudentFeeDetails.rejected, (state, action) => {
        state.loading.details = false;
        state.error = action.payload;
      })

      // ============ RECORD FEE PAYMENT ============
      .addCase(recordFeePayment.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(recordFeePayment.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(recordFeePayment.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ ADD FEE DISCOUNT ============
      .addCase(addFeeDiscount.pending, (state) => {
        state.loading.action = true;
        state.error = null;
      })
      .addCase(addFeeDiscount.fulfilled, (state) => {
        state.loading.action = false;
        state.success = true;
      })
      .addCase(addFeeDiscount.rejected, (state, action) => {
        state.loading.action = false;
        state.error = action.payload;
      })

      // ============ FEE STATS ============
      .addCase(getFeeStats.pending, (state) => {
        state.loading.stats = true;
        state.error = null;
      })
      .addCase(getFeeStats.fulfilled, (state, action) => {
        state.loading.stats = false;
        state.feeStats = action.payload.data;
      })
      .addCase(getFeeStats.rejected, (state, action) => {
        state.loading.stats = false;
        state.error = action.payload;
      })

      // ============ FEE COLLECTION CHART ============
      .addCase(getFeeCollectionChart.pending, (state) => {
        state.loading.charts = true;
        state.error = null;
      })
      .addCase(getFeeCollectionChart.fulfilled, (state, action) => {
        state.loading.charts = false;
        const payload = action.payload;
        state.feeCollectionChartData = Array.isArray(payload?.data) ? payload.data : [];
      })
      .addCase(getFeeCollectionChart.rejected, (state, action) => {
        state.loading.charts = false;
        state.error = action.payload;
        state.feeCollectionChartData = [];
      })

      // ============ FEE STATUS CHART ============
      .addCase(getFeeStatusChart.pending, (state) => {
        state.loading.charts = true;
        state.error = null;
      })
      .addCase(getFeeStatusChart.fulfilled, (state, action) => {
        state.loading.charts = false;
        const payload = action.payload;
        state.feeStatusChartData = Array.isArray(payload?.data) ? payload.data : [];
      })
      .addCase(getFeeStatusChart.rejected, (state, action) => {
        state.loading.charts = false;
        state.error = action.payload;
        state.feeStatusChartData = [];
      })

      // ============ STUDENT OPTIONS ============
      .addCase(getStudentOptions.pending, (state) => {
        state.studentOptionsLoading = true;
      })
      .addCase(getStudentOptions.fulfilled, (state, action) => {
        state.studentOptionsLoading = false;
        // Handle different response structures
        state.studentOptions = action.payload.data?.students || action.payload.data?.options || action.payload.data || [];
        state.studentOptionsPagination = action.payload.data?.pagination || initialState.studentOptionsPagination;
      })
      .addCase(getStudentOptions.rejected, (state) => {
        state.studentOptionsLoading = false;
        state.studentOptions = [];
      })

      // ============ CLASS OPTIONS ============
      .addCase(getClassOptions.pending, (state) => {
        state.classOptionsLoading = true;
      })
      .addCase(getClassOptions.fulfilled, (state, action) => {
        state.classOptionsLoading = false;
        // Handle different response structures
        state.classOptions = action.payload.data?.classes || action.payload.data?.options || action.payload.data || [];
        state.classOptionsPagination = action.payload.data?.pagination || initialState.classOptionsPagination;
      })
      .addCase(getClassOptions.rejected, (state) => {
        state.classOptionsLoading = false;
        state.classOptions = [];
      });
  },
});

export const {
  resetFeeState,
  clearCurrentFeeStructure,
  clearCurrentStudentFee,
  clearStudentOptions,
  clearClassOptions,
  clearError,
  clearSuccess,
} = feeSlice.actions;

export default feeSlice.reducer;