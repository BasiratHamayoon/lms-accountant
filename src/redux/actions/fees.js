import axiosInstance from '../../utils/axiosInstance';

// Base path for accounts routes
const ACCOUNTS_BASE = '/accounts';

// ============ FEE STRUCTURES ============

export const getFeeStructuresListAPI = async (queryParams) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/fee-structures`, { params: queryParams });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const createFeeStructureAPI = async (feeStructureData) => {
  try {
    const { data } = await axiosInstance.post(`${ACCOUNTS_BASE}/fee-structures`, feeStructureData);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const getFeeStructureDetailsAPI = async (id) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/fee-structures/${id}`);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const updateFeeStructureAPI = async (id, feeStructureData) => {
  try {
    const { data } = await axiosInstance.put(`${ACCOUNTS_BASE}/fee-structures/${id}`, feeStructureData);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const deleteFeeStructureAPI = async (id) => {
  try {
    const { data } = await axiosInstance.delete(`${ACCOUNTS_BASE}/fee-structures/${id}`);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

// ============ FEE STATS & CHARTS ============

export const getFeeStatsAPI = async (queryParams) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/fee-stats`, { params: queryParams });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const getFeeCollectionChartAPI = async (year) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/fee-collection-chart`, { params: { year } });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const getFeeStatusChartAPI = async () => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/fee-status-chart`);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

// ============ STUDENT FEES ============

export const getStudentFeesListAPI = async (queryParams) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/student-fees`, { params: queryParams });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const assignFeeStructureAPI = async (assignmentData) => {
  try {
    const { data } = await axiosInstance.post(`${ACCOUNTS_BASE}/student-fees/assign`, assignmentData);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const getStudentFeeDetailsAPI = async (id) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/student-fees/${id}`);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const recordFeePaymentAPI = async (paymentData) => {
  try {
    const { data } = await axiosInstance.post(`${ACCOUNTS_BASE}/student-fees/payment`, paymentData);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

export const addFeeDiscountAPI = async (id, discountData) => {
  try {
    const { data } = await axiosInstance.post(`${ACCOUNTS_BASE}/student-fees/${id}/discount`, discountData);
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

// ============ STUDENTS LIST (for dropdown options) ============

export const getStudentListAPI = async (queryParams) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/students`, { params: queryParams });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};

// ============ CLASS OPTIONS (for dropdown options) ============

export const getClassOptionsAPI = async (queryParams) => {
  try {
    const { data } = await axiosInstance.get(`${ACCOUNTS_BASE}/classes-options`, { params: queryParams });
    return data;
  } catch (error) {
    throw error.response?.data?.message || error.message;
  }
};