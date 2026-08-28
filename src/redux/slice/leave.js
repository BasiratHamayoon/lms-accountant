import { createSlice } from '@reduxjs/toolkit';
import {
  accountantApplyLeave,
  accountantGetMyLeaves,
  accountantGetMyQuota,
  accountantGetLeaveDetails,
  accountantCancelLeave,
} from '../actions/leave';

const initialState = {
  // My Leaves
  myLeaves: [],
  myLeavesLoading: false,
  myLeavesError: null,
  myLeavesPagination: {
    total: 0,
    page: 1,
    limit: 10,
    pages: 0,
  },
  
  // Leave Details
  selectedLeave: null,
  leaveDetailsLoading: false,
  leaveDetailsError: null,
  
  // Quota
  accountantQuota: null,
  quotaLoading: false,
  quotaError: null,
  
  // Apply Leave
  applyLeaveLoading: false,
  applyLeaveSuccess: false,
  applyLeaveError: null,
  
  // Cancel Leave
  cancelLeaveLoading: false,
  
  // Filters
  myLeavesFilters: {
    status: 'all',
    leaveType: 'all',
  },
};

const accountantLeaveSlice = createSlice({
  name: 'accountantLeave',
  initialState,
  reducers: {
    // Clear errors
    clearLeaveErrors: (state) => {
      state.myLeavesError = null;
      state.quotaError = null;
      state.applyLeaveError = null;
      state.leaveDetailsError = null;
    },
    
    // Clear success flags
    clearLeaveSuccess: (state) => {
      state.applyLeaveSuccess = false;
    },
    
    // Set selected leave
    setSelectedLeave: (state, action) => {
      state.selectedLeave = action.payload;
    },
    
    // Clear selected leave
    clearSelectedLeave: (state) => {
      state.selectedLeave = null;
    },
    
    // Set my leaves filters
    setMyLeavesFilters: (state, action) => {
      state.myLeavesFilters = { ...state.myLeavesFilters, ...action.payload };
    },
    
    // Reset filters
    resetFilters: (state) => {
      state.myLeavesFilters = { status: 'all', leaveType: 'all' };
    },
    
    // Reset leave state
    resetLeaveState: () => initialState,
    
    // Update quota locally (after applying leave)
    updateQuotaLocally: (state, action) => {
      const { leaveType, days, operation } = action.payload;
      if (state.accountantQuota && state.accountantQuota.quotas[leaveType]) {
        if (operation === 'add_pending') {
          state.accountantQuota.quotas[leaveType].pending += days;
        } else if (operation === 'remove_pending') {
          state.accountantQuota.quotas[leaveType].pending = Math.max(
            0,
            state.accountantQuota.quotas[leaveType].pending - days
          );
        }
        // Recalculate available
        const quota = state.accountantQuota.quotas[leaveType];
        quota.available = quota.total - quota.used - quota.pending;
      }
    },
  },
  extraReducers: (builder) => {
    // ============ Apply Leave ============
    builder
      .addCase(accountantApplyLeave.pending, (state) => {
        state.applyLeaveLoading = true;
        state.applyLeaveError = null;
        state.applyLeaveSuccess = false;
      })
      .addCase(accountantApplyLeave.fulfilled, (state, action) => {
        state.applyLeaveLoading = false;
        state.applyLeaveSuccess = true;
        // Add new leave to the beginning of myLeaves
        if (action.payload.leave) {
          state.myLeaves.unshift(action.payload.leave);
          state.myLeavesPagination.total += 1;
        }
      })
      .addCase(accountantApplyLeave.rejected, (state, action) => {
        state.applyLeaveLoading = false;
        state.applyLeaveError = action.payload;
      });

    // ============ Get My Leaves ============
    builder
      .addCase(accountantGetMyLeaves.pending, (state) => {
        state.myLeavesLoading = true;
        state.myLeavesError = null;
      })
      .addCase(accountantGetMyLeaves.fulfilled, (state, action) => {
        state.myLeavesLoading = false;
        state.myLeaves = action.payload.leaves || [];
        state.myLeavesPagination = action.payload.pagination || {
          total: 0,
          page: 1,
          limit: 10,
          pages: 0,
        };
      })
      .addCase(accountantGetMyLeaves.rejected, (state, action) => {
        state.myLeavesLoading = false;
        state.myLeavesError = action.payload;
        state.myLeaves = [];
      });

    // ============ Get My Quota ============
    builder
      .addCase(accountantGetMyQuota.pending, (state) => {
        state.quotaLoading = true;
        state.quotaError = null;
      })
      .addCase(accountantGetMyQuota.fulfilled, (state, action) => {
        state.quotaLoading = false;
        state.accountantQuota = action.payload;
      })
      .addCase(accountantGetMyQuota.rejected, (state, action) => {
        state.quotaLoading = false;
        state.quotaError = action.payload;
      });

    // ============ Get Leave Details ============
    builder
      .addCase(accountantGetLeaveDetails.pending, (state) => {
        state.leaveDetailsLoading = true;
        state.leaveDetailsError = null;
      })
      .addCase(accountantGetLeaveDetails.fulfilled, (state, action) => {
        state.leaveDetailsLoading = false;
        state.selectedLeave = action.payload.leave;
      })
      .addCase(accountantGetLeaveDetails.rejected, (state, action) => {
        state.leaveDetailsLoading = false;
        state.leaveDetailsError = action.payload;
      });

    // ============ Cancel Leave ============
    builder
      .addCase(accountantCancelLeave.pending, (state) => {
        state.cancelLeaveLoading = true;
      })
      .addCase(accountantCancelLeave.fulfilled, (state, action) => {
        state.cancelLeaveLoading = false;
        // Remove cancelled leave from myLeaves
        if (action.payload.cancelledLeave) {
          state.myLeaves = state.myLeaves.filter(
            (leave) => leave._id !== action.payload.cancelledLeave._id
          );
          state.myLeavesPagination.total = Math.max(0, state.myLeavesPagination.total - 1);
        }
      })
      .addCase(accountantCancelLeave.rejected, (state) => {
        state.cancelLeaveLoading = false;
      });
  },
});

export const {
  clearLeaveErrors,
  clearLeaveSuccess,
  setSelectedLeave,
  clearSelectedLeave,
  setMyLeavesFilters,
  resetFilters,
  resetLeaveState,
  updateQuotaLocally,
} = accountantLeaveSlice.actions;

export default accountantLeaveSlice.reducer;