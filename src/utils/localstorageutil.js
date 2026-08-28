import CONSTANTS from '@data/Constants';

export const storeInLocalStorage = (key, value) => {
  try {
    if (value !== undefined && value !== null) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    console.error('LocalStorage: Error storing:', key, error);
  }
};

export const getLocalStorageValue = key => {
  try {
    const value = localStorage.getItem(key);
    if (value && value !== 'undefined' && value !== 'null') {
      return JSON.parse(value);
    }
    return null;
  } catch (error) {
    console.error('LocalStorage: Error reading:', key, error);
    localStorage.removeItem(key);
    return null;
  }
};

export const removeFromLocalStorage = key => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('LocalStorage: Error removing:', key, error);
  }
};

export const storeTokens = ({ accessToken, refreshToken, adminData }) => {
  console.log('Storing tokens:', { 
    hasAccessToken: !!accessToken, 
    hasRefreshToken: !!refreshToken,
    hasAdminData: !!adminData 
  });
  
  if (accessToken) {
    storeInLocalStorage(CONSTANTS.ACCESS_TOKEN, accessToken);
  }
  if (refreshToken) {
    storeInLocalStorage(CONSTANTS.REFRESH_TOKEN, refreshToken);
  }
  if (adminData) {
    storeInLocalStorage(CONSTANTS.ADMIN_DATA, adminData);
  }
};

export const getTokens = () => {
  const accessToken = getLocalStorageValue(CONSTANTS.ACCESS_TOKEN);
  const refreshToken = getLocalStorageValue(CONSTANTS.REFRESH_TOKEN);
  
  if (accessToken && refreshToken) {
    return { accessToken, refreshToken };
  }
  return null;
};

export const getAccessToken = () => {
  return getLocalStorageValue(CONSTANTS.ACCESS_TOKEN);
};

export const getRefreshToken = () => {
  return getLocalStorageValue(CONSTANTS.REFRESH_TOKEN);
};

export const getStoredAdminData = () => {
  return getLocalStorageValue(CONSTANTS.ADMIN_DATA);
};

export const removeTokens = () => {
  console.log('Removing all tokens from localStorage');
  removeFromLocalStorage(CONSTANTS.ACCESS_TOKEN);
  removeFromLocalStorage(CONSTANTS.REFRESH_TOKEN);
  removeFromLocalStorage(CONSTANTS.ADMIN_DATA);
};

export const clearTokens = removeTokens;

export const hasStoredTokens = () => {
  const accessToken = getAccessToken();
  const refreshToken = getRefreshToken();
  const hasTokens = Boolean(accessToken && refreshToken);
  console.log('hasStoredTokens check:', hasTokens);
  return hasTokens;
};
