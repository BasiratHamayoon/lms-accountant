import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoutes = ({ children }) => {
  const location = useLocation();
  const { isLoggedIn, isAuthChecked, data } = useSelector(state => state.auth);

  if (!isAuthChecked) {
    return null;
  }

  const getRole = (obj) => {
    if (!obj) return null;
    
    
    if (obj.role) return obj.role;
    
    
    if (obj.studentData?.role) return obj.studentData.role;  
    if (obj.userData?.role) return obj.userData.role;
    if (obj.adminData?.role) return obj.adminData.role;
    if (obj.data?.role) return obj.data.role;
    
    return null;
  };

  const userRole = getRole(data);
  
  console.log('PrivateRoutes:', { isLoggedIn, userRole, data });

  if (isLoggedIn && userRole === 'accountant') {
    return children;
  }

  return (
    <Navigate
      to='/signin'
      state={{ from: location.pathname }}
      replace
    />
  );
};

export default PrivateRoutes;