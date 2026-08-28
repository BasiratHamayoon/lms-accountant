import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { login, forgotPasswordApi, resetPasswordApi } from '@redux/actions/auth';
import {
  storeTokens,
  removeTokens,
  hasStoredTokens,
  getStoredAdminData
} from '@utils/localstorageutil';

export const signIn = createAsyncThunk(
  'auth/signin',
  async (body, { rejectWithValue }) => {
    try {
      const response = await login(body);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const forgotPass = createAsyncThunk(
  'auth/forgotPass',
  async (body, { rejectWithValue }) => {
    try {
      const response = await forgotPasswordApi(body);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to send OTP');
    }
  }
);

export const resetPass = createAsyncThunk(
  'auth/resetPass',
  async (body, { rejectWithValue }) => {
    try {
      const response = await resetPasswordApi(body);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reset password');
    }
  }
);

const getInitialState = () => {
  const hasTokens = hasStoredTokens();
  const storedData = getStoredAdminData();

  return {
    isLoggedIn: hasTokens && !!storedData,
    isAuthChecked: false,
    data: storedData,
    error: null,
    loading: false,
    message: null
  };
};

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    forceLogout: (state) => {
      state.isLoggedIn = false;
      state.isAuthChecked = true;
      state.data = null;
      state.loading = false;
      state.error = null;
      state.message = null;
      removeTokens();
    },

    clearMessage: (state) => {
      state.message = null;
      state.error = null;
    },

    setAuthVerified: (state, { payload }) => {
      state.isAuthChecked = true;
      state.isLoggedIn = true;
      state.loading = false;
      state.error = null;

      if (payload?.adminData) {
        state.data = payload.adminData;
      }
    },

    setAuthFailed: (state) => {
      state.isAuthChecked = true;
      state.isLoggedIn = false;
      state.data = null;
      state.loading = false;
      removeTokens();
    },

    setLoading: (state, { payload }) => {
      state.loading = payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(signIn.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.isAuthChecked = true;
        state.error = null;

        const data = payload?.data || payload;

        const userData =
          data?.adminData ||
          data?.accountantData ||
          data?.hrData ||
          data?.studentData ||
          data?.teacherData ||
          data?.userData ||
          data;

        state.data = userData;

        const accessToken = data?.accessToken || payload?.accessToken;
        const refreshToken = data?.refreshToken || payload?.refreshToken;

        if (accessToken) {
          storeTokens({
            accessToken,
            refreshToken,
            adminData: userData
          });
        }
      })
      .addCase(signIn.rejected, (state, { payload }) => {
        state.loading = false;
        state.isLoggedIn = false;
        state.isAuthChecked = true;
        state.error = payload;
      });

    builder
      .addCase(forgotPass.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(forgotPass.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.message = payload?.message || 'OTP Sent Successfully';
      })
      .addCase(forgotPass.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });

    builder
      .addCase(resetPass.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.message = null;
      })
      .addCase(resetPass.fulfilled, (state) => {
        state.loading = false;
        state.message = 'Password reset successfully';
      })
      .addCase(resetPass.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  }
});

export const {
  forceLogout,
  clearMessage,
  setAuthFailed,
  setAuthVerified,
  setLoading
} = authSlice.actions;

export default authSlice.reducer;