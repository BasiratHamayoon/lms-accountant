import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "sonner";

// Fetch salary list
export const fetchSalaryList = createAsyncThunk(
  "salary/fetchList",
  async (params, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/accounts/salary/list", { params });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch salaries");
    }
  }
);

export const fetchStaffList = createAsyncThunk(
  "salary/fetchStaffList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/accounts/staff", {
        params: { limit: 1000 } // Request more staff to avoid pagination issues
      });
      
      // Return the staff array from the nested response
      return response.data.data?.staff || [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch staff list");
    }
  }
);

// Fetch salary summary
export const fetchSalarySummary = createAsyncThunk(
  "salary/fetchSummary",
  async ({ month, year }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/accounts/salary-summary", { 
        params: { month, year } 
      });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch summary");
    }
  }
);

// Fetch salary details
export const fetchSalaryDetails = createAsyncThunk(
  "salary/fetchDetails",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/accounts/salary/${id}`);
      return response.data.data.salary;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch details");
    }
  }
);

// Generate salaries
export const generateSalaries = createAsyncThunk(
  "salary/generate",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/accounts/salary/generate", data);
      toast.success(response.data.message || "Salary generated successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to generate salaries");
    }
  }
);

// Update salary
export const updateSalary = createAsyncThunk(
  "salary/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/accounts/salary/${id}`, data);
      toast.success("Salary updated successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to update salary");
    }
  }
);

// Pay salary
export const paySalary = createAsyncThunk(
  "salary/pay",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/accounts/salary/pay", data);
      toast.success("Payment recorded successfully");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to record payment");
    }
  }
);

const initialState = {
  salaries: [],
  staffList: [], // Added staffList state
  summary: {
    totalAmount: 0,
    paidCount: 0,
    unpaidCount: 0,
    totalCount: 0,
  },
  salaryDetails: null,
  pagination: { total: 0, page: 1, pages: 1, limit: 10 },
  loading: false,
  detailsLoading: false,
  actionLoading: false,
  error: null,
};

const salarySlice = createSlice({
  name: "salary",
  initialState,
  reducers: {
    clearDetails: (state) => {
      state.salaryDetails = null;
    },
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch salary list
      .addCase(fetchSalaryList.pending, (state) => { 
        state.loading = true; 
        state.error = null;
      })
      .addCase(fetchSalaryList.fulfilled, (state, action) => {
        state.loading = false;
        state.salaries = action.payload.salaries || [];
        state.pagination = action.payload.pagination || { total: 0, page: 1, pages: 1, limit: 10 };
      })
      .addCase(fetchSalaryList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload);
      })

      // Fetch Staff List (NEW)
      .addCase(fetchStaffList.fulfilled, (state, action) => {
        state.staffList = action.payload || [];
      })
      // We generally don't block UI for staff list failure, just log or toast if critical

      // Fetch salary details
      .addCase(fetchSalaryDetails.pending, (state) => { 
        state.detailsLoading = true; 
      })
      .addCase(fetchSalaryDetails.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.salaryDetails = action.payload;
      })
      .addCase(fetchSalaryDetails.rejected, (state, action) => { 
        state.detailsLoading = false; 
        toast.error(action.payload);
      })

      // Fetch salary summary
      .addCase(fetchSalarySummary.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchSalarySummary.fulfilled, (state, action) => {
        state.summary = { ...state.summary, ...action.payload.summary };
      })
      .addCase(fetchSalarySummary.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Generate salaries
      .addCase(generateSalaries.pending, (state) => { 
        state.actionLoading = true; 
      })
      .addCase(generateSalaries.fulfilled, (state) => { 
        state.actionLoading = false; 
      })
      .addCase(generateSalaries.rejected, (state, action) => { 
        state.actionLoading = false; 
        toast.error(action.payload); 
      })

      // Pay salary
      .addCase(paySalary.pending, (state) => { 
        state.actionLoading = true; 
      })
      .addCase(paySalary.fulfilled, (state, action) => { 
        state.actionLoading = false;
        // Update the salary status in the list if it exists
        const salaryId = action.payload?.salaryId;
        if (salaryId) {
          const index = state.salaries.findIndex(s => s.id === salaryId);
          if (index !== -1) {
            state.salaries[index].paymentStatus = 'paid';
            state.salaries[index].status = 'paid';
          }
        }
      })
      .addCase(paySalary.rejected, (state, action) => { 
        state.actionLoading = false; 
        toast.error(action.payload); 
      })

      // Update salary
      .addCase(updateSalary.pending, (state) => { 
        state.actionLoading = true; 
      })
      .addCase(updateSalary.fulfilled, (state, action) => { 
        state.actionLoading = false;
        // Update the salary in the list if it exists
        const updatedSalary = action.payload?.salary;
        if (updatedSalary) {
          const index = state.salaries.findIndex(s => s.id === updatedSalary.id);
          if (index !== -1) {
            state.salaries[index] = { ...state.salaries[index], ...updatedSalary };
          }
        }
      })
      .addCase(updateSalary.rejected, (state, action) => { 
        state.actionLoading = false; 
        toast.error(action.payload); 
      });
  },
});

export const { clearDetails, resetError } = salarySlice.actions;
export default salarySlice.reducer;