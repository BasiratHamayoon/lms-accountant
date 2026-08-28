import { createSlice } from '@reduxjs/toolkit';
import asyncThunkRequest from '@utils/asyncThunkRequest';
import {
  fetchProfile,
  updateProfile,
  changePassword,
  changeEmail
} from '@redux/actions/setting';

export const getProfile = asyncThunkRequest(
  'setting/getProfile',
  () => fetchProfile()
);

export const updateUserProfile = asyncThunkRequest(
  'setting/updateProfile',
  body => updateProfile(body)
);

export const changeUserPassword = asyncThunkRequest(
  'setting/changePassword',
  body => changePassword(body)
);

export const changeUserEmail = asyncThunkRequest(
  'setting/changeEmail',
  body => changeEmail(body)
);

// Helper function to extract profile data from various response structures
const extractProfileData = (payload) => {
  // If payload has a data property, check inside it first
  const data = payload?.data || payload;
  
  return (
    data?.hrData ||
    data?.studentData ||
    data?.adminData ||
    data?.accountantData ||  // 👈 ADD THIS - Missing accountantData check!
    data?.teacherData ||
    data?.userData ||
    data
  );
};

const settingSlice = createSlice({
  name: 'setting',
  initialState: {
    profile: null,
    loadingProfile: false,
    updatingProfile: false,
    changingPassword: false,
    changingEmail: false,
    error: null
  },
  reducers: {
    clearSettingError: (state) => {
      state.error = null;
    }
  },
  extraReducers: builder => {
    // Get Profile
    builder
      .addCase(getProfile.pending, state => {
        state.loadingProfile = true;
        state.error = null;
      })
      .addCase(getProfile.fulfilled, (state, { payload }) => {
        state.loadingProfile = false;
        state.profile = extractProfileData(payload);
        console.log('✅ Profile loaded:', state.profile); // Debug log
      })
      .addCase(getProfile.rejected, (state, { payload, error }) => {
        state.loadingProfile = false;
        state.error = payload || error?.message || 'Something went wrong';
      });

    // Update Profile
    builder
      .addCase(updateUserProfile.pending, state => {
        state.updatingProfile = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, { payload }) => {
        state.updatingProfile = false;
        state.profile = extractProfileData(payload);
      })
      .addCase(updateUserProfile.rejected, (state, { payload, error }) => {
        state.updatingProfile = false;
        state.error = payload || error?.message || 'Something went wrong';
      });

    // Change Password
    builder
      .addCase(changeUserPassword.pending, state => {
        state.changingPassword = true;
        state.error = null;
      })
      .addCase(changeUserPassword.fulfilled, state => {
        state.changingPassword = false;
      })
      .addCase(changeUserPassword.rejected, (state, { payload, error }) => {
        state.changingPassword = false;
        state.error = payload || error?.message || 'Something went wrong';
      });

    // Change Email
    builder
      .addCase(changeUserEmail.pending, state => {
        state.changingEmail = true;
        state.error = null;
      })
      .addCase(changeUserEmail.fulfilled, (state, { payload }) => {
        state.changingEmail = false;
        const profileData = extractProfileData(payload);
        if (profileData) {
          state.profile = profileData;
        }
      })
      .addCase(changeUserEmail.rejected, (state, { payload, error }) => {
        state.changingEmail = false;
        state.error = payload || error?.message || 'Something went wrong';
      });
  }
});

export const { clearSettingError } = settingSlice.actions;
export default settingSlice.reducer;