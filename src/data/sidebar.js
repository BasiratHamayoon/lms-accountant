import {
  LayoutDashboard,
  Settings,
  Bell,
  CreditCard,
  DollarSign,
  FileBarChart,
  Receipt,
  FileText,
} from 'lucide-react';

export const accountantSidebarData = {
  navItems: [
    {
      title: 'Dashboard',
      url: '/',
      icon: LayoutDashboard
    },
    {
      title: 'salary',
      url: '/salary',
      icon: CreditCard
    },
    {
      title: 'Expenses',
      url: '/expenses',
      icon: DollarSign
    },
    {
      title: 'Fee',
      url: '/fee',
      icon: Receipt
    },
    {
      title: 'Leave',
      url: '/leave',
      icon: FileText
    },
    {
      title: 'Reports',
      url: '/reports',
      icon: FileBarChart
    },
    {
      title: 'Notifications',
      url: '/notifications',
      icon: Bell
    },
    {
      title: 'Settings',
      url: '/settings',
      icon: Settings
    },
  ]
};