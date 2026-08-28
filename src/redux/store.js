import { configureStore } from '@reduxjs/toolkit';
import authSlice from '@redux/slice/authSlice';
import { attachStore } from '@utils/axiosInstance';
import userSlice from '@redux/slice/userSlice';
import settingSlice from '@redux/slice/settingSlice'
import timetableReducer from '@redux/slice/timetableSlice';
import notificationReducer from '@redux/slice/notificationSlice'
import departmentReducer from '@redux/slice/departmentSlice'
import classReducer from '@redux/slice/classSlice'
import expenseSlice from '@redux/slice/expenseSlice'
import reportReducer from '@redux/slice/reportSlice';
import feeReducer from '@redux/slice/feeSlice'
import accountantLeaveReducer from './slice/leave';
import queriesReducer from '@redux/slice/queriesSlice'
import salaryReducer from '@redux/slice/salarySlice'
import dashboardReducer from '@redux/slice/dashboardSlice'

const store = configureStore({
  reducer: {
    auth: authSlice,
    users: userSlice,
    classes: classReducer,
    setting: settingSlice,
    timetables: timetableReducer,
    departments: departmentReducer,
    notifications: notificationReducer,
    expenses: expenseSlice,
    reports: reportReducer,
    fees: feeReducer,
    leave: accountantLeaveReducer,
    queries: queriesReducer,
    salary: salaryReducer,
    accounting: dashboardReducer,
  }
});

attachStore(store);
export default store;