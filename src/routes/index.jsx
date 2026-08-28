import { createBrowserRouter } from 'react-router-dom';
import Login from '@pages/auth/Login';
import DashboardLayout from '@layouts/DashboardLayout';
import Dashboard from '@pages/private/Dashboard';
import Notifications from '@pages/private/Notifications';
import Settings from '@pages/private/Settings';
import RedirectRoute from './RedirectRoutes';
import Salary from '@pages/private/Salary';
import PrivateRoutes from './PrivateRoutes';
import Expense from '@pages/private/Expense';
import Reports from '@pages/private/Reports';
import Fee from '@pages/private/Fee';
import ResetPassword from '@pages/auth/ResetPassword';
import Leave from '@pages/private/Leave';

export default createBrowserRouter([
  {
    path: '/signin',
    element: (
      <RedirectRoute>
        <Login />
      </RedirectRoute>
    )
  },
      {
        path:"/resetPassword",
        element: <ResetPassword/>
    },
  {
    path: '/',
    element: (
      <PrivateRoutes>
        <DashboardLayout />
      </PrivateRoutes>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'Salary',
        element: <Salary />
      },
      {
        path: 'expenses',
        element: <Expense />
      },
      {
        path: 'fee',
        element: <Fee />
      },
       {
        path: 'leave',
        element: <Leave />
      },
      {
        path: 'reports', 
        element: <Reports />
      },
      {
        path: 'notifications', 
        element: <Notifications />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  }
]);