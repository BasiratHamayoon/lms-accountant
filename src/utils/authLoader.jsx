import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAuthVerified, setAuthFailed } from '@redux/slice/authSlice';
import { getProfile } from '@redux/slice/settingSlice';
import { 
  hasStoredTokens, 
  getStoredAdminData, 
  storeInLocalStorage 
} from '@utils/localstorageutil';
import MainLoader from '@maincomponents/loaders/MainLoader';
import CONSTANTS from '@data/Constants';

const AuthLoader = ({ children }) => {
  const dispatch = useDispatch();
  const { isAuthChecked } = useSelector(state => state.auth);
  const isVerifying = useRef(false);

  useEffect(() => {
    const verifyAuth = async () => {
      // Prevent multiple simultaneous verification attempts
      if (isVerifying.current) {
        return;
      }

      // No tokens = not authenticated
      if (!hasStoredTokens()) {
        console.log('AuthLoader: No tokens found');
        dispatch(setAuthFailed());
        return;
      }

      isVerifying.current = true;

      try {
        console.log('AuthLoader: Verifying auth with stored tokens...');
        const result = await dispatch(getProfile()).unwrap();
        
        console.log('AuthLoader: getProfile result:', result);

        // Since asyncThunkRequest already extracts response.data.data || response.data,
        // the result here is already the inner data
        // It could be: { adminData: {...} } or { accountantData: {...} } or the user object directly
        
        const extractUserData = (data) => {
          if (!data) return null;
          
          // If data has a role-specific key, extract it
          if (data.adminData) return data.adminData;
          if (data.accountantData) return data.accountantData;
          if (data.hrData) return data.hrData;
          if (data.studentData) return data.studentData;
          if (data.teacherData) return data.teacherData;
          if (data.userData) return data.userData;
          
          // If data itself looks like a user object (has _id or id or email), return it
          if (data._id || data.id || data.email || data.role) {
            return data;
          }
          
          return null;
        };

        const adminData = extractUserData(result);
        
        console.log('AuthLoader: Extracted user data:', adminData);

        if (!adminData) {
          console.log('AuthLoader: No valid user data found');
          dispatch(setAuthFailed());
          return;
        }

        // Update stored admin data with fresh data
        storeInLocalStorage(CONSTANTS.ADMIN_DATA, adminData);

        dispatch(setAuthVerified({ adminData }));
        console.log('AuthLoader: Auth verified successfully');
        
      } catch (error) {
        console.error('AuthLoader: Auth verification failed:', error);
        
        // Check if it's a network error and we have stored data
        const storedAdminData = getStoredAdminData();
        const isNetworkError = 
          error?.code === 'ERR_NETWORK' || 
          error?.message?.includes('Network Error') ||
          error?.message?.includes('timeout') ||
          !navigator.onLine;
        
        if (storedAdminData && isNetworkError) {
          console.log('AuthLoader: Network error but have stored data, keeping auth');
          dispatch(setAuthVerified({ adminData: storedAdminData }));
        } else {
          dispatch(setAuthFailed());
        }
      } finally {
        isVerifying.current = false;
      }
    };

    if (!isAuthChecked) {
      verifyAuth();
    }
  }, [dispatch, isAuthChecked]);

  // Show MainLoader while checking auth
  if (!isAuthChecked) {
    return <MainLoader />;
  }

  return children;
};

export default AuthLoader;