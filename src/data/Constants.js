import { 
  DollarSign,
  CreditCard,
  Users,
  Receipt,
} from 'lucide-react';

const CONSTANTS = {
  ACCESS_TOKEN: 'acc_tk',
  REFRESH_TOKEN: 'ref_tk',
  LOCATION: 'route_history',
  SIDEBAR_STATE: 'sidebar_state',
  SIDEBAR_STATE_AGE: 60 * 60 * 24 * 7, 
  SIDEBAR_WIDTH: {
    EXPANDED: '16rem',     
    COLLAPSED: '5rem',     
    MOBILE: '18rem'       
  },
  SIDEBAR_ANIMATION: {
    DURATION: 300,         
  },
  SIDEBAR_BREAKPOINT: 'md',
  SIDEBAR_KEYBOARD_SHORTCUT: 'b',
  HEADER_HEIGHT: '4rem',    
  CONTENT_PADDING: {
    DESKTOP: '1.5rem',    
    MOBILE: '1rem'     
  },
  LOGIN: {
    INPUT_ICON_SIZE: 18,
    PROFILE_ICON_SIZE: 24,
    ANIMATION_DURATION: 800
  },
  MODAL_TYPES: {
    NOTIFICATION: 'notification',
  }
};

export const SIDEBAR_STATES = {
  EXPANDED: 'expanded',
  COLLAPSED: 'collapsed',
  MOBILE: 'mobile',
  HIDDEN: 'hidden'
};

export const SIDEBAR_VARIANTS = {
  FLOATING: 'floating',
  INSET: 'inset',
  BORDERED: 'bordered'
};

export const SIDEBAR_COLLAPSIBLE = {
  ICON: 'icon',
  OFF: 'off'
};

export const ICON_CONFIG = {
  SIZE: {
    EXPANDED: 'w-5 h-5',
    COLLAPSED: 'w-5 h-5'
  },
  CONTAINER_SIZE: {
    EXPANDED: 'w-10 h-10',
    COLLAPSED: 'w-10 h-10'
  }
};

export const SIDEBAR_COLORS = {
  Dashboard: {
    normal: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
    active: 'bg-blue-500 text-white dark:bg-blue-600'
  },
  Notifications: {
    normal: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
    active: 'bg-emerald-500 text-white dark:bg-emerald-600'
  },
  Settings: {
    normal: 'bg-gray-500/10 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400',
    active: 'bg-gray-500 text-white dark:bg-gray-600'
  },
  Salary: {
    normal: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400',
    active: 'bg-cyan-500 text-white dark:bg-cyan-600'
  },
   Expenses: { 
    normal: 'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400',
    active: 'bg-pink-500 text-white dark:bg-pink-600'
  },
  Reports: { 
    normal: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
    active: 'bg-amber-500 text-white dark:bg-amber-600'
  },
   Fee: {
    normal: 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400',
    active: 'bg-green-500 text-white dark:bg-green-600'
  },
  Leave: {
    normal: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400',
    active: 'bg-purple-500 text-white dark:bg-purple-600'
  }
};

export const LOGO_CONFIG = {
  SIZE: {
    EXPANDED: 'w-10 h-10',
    COLLAPSED: 'w-10 h-10' 
  },
  CONTAINER: {
    EXPANDED: 'w-10 h-10',
    COLLAPSED: 'w-12 h-12' 
  },
  TEXT: {
    EXPANDED: {
      primary: 'ACCOUNT LMS',
      secondary: 'Management Portal'
    },
    COLLAPSED: {
      primary: 'A'
    }
  }
};

export const USER_STATUS = {
  active: 'ACTIVE',
  pending: 'PENDING',
  blocked: 'BLOCKED'
};

export const USER_STATUS_COLOR = new Map([
  ['ACTIVE', 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200'],
  ['PENDING', 'bg-yellow-200/40 text-yellow-700 dark:text-yellow-100 border-yellow-300'],
  ['BLOCKED', 'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10']
]);

export const LOGIN_ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  },
  leftSide: {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  },
  rightSide: {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.5
      }
    }
  },
  formContainer: {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.7
      }
    }
  },
  formItems: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.8
      }
    }
  },
  item: {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  },
  error: {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  },
  button: {
    hover: { scale: 1.02 },
    tap: { scale: 0.98 }
  },
  icon: {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  },
  image: {
    hover: { scale: 1.02 },
    transition: { duration: 0.3 }
  }
};

export const ANIMATION_CONFIG = {
  ease: {
    smooth: [0.25, 0.46, 0.45, 0.94],
    bounce: [0.68, -0.55, 0.265, 1.55],
    sharp: [0.4, 0, 0.6, 1]
  },
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
    verySlow: 1.2
  },
  stagger: {
    fast: 0.1,
    normal: 0.15,
    slow: 0.2
  }
};

export const CHART_CONSTANTS = {
  SALARY: {
    DISTRIBUTION: {
      type: 'bar',
      xAxisKey: 'month',
      bars: [
        { 
          dataKey: 'paid', 
          name: 'salary.status.paid', 
          color: '#3b82f6',
          fill: '#3b82f6'
        },
        { 
          dataKey: 'unpaid', 
          name: 'salary.status.unpaid', 
          color: '#ef4444',
          fill: '#ef4444'
        },
        { 
          dataKey: 'partial', 
          name: 'salary.status.partial', 
          color: '#f59e0b',
          fill: '#f59e0b'
        }
      ],
      chartConfig: {
        paid: { label: "Paid", color: "#3b82f6", fill: "#3b82f6" },
        unpaid: { label: "Unpaid", color: "#ef4444", fill: "#ef4444" },
        partial: { label: "Partial", color: "#f59e0b", fill: "#f59e0b" }
      }
    },
    BY_STATUS: {
      type: 'pie',
      colors: [
        "#10b981", 
        "#ef4444",
        "#f59e0b", 
        "#3b82f6", 
        "#8b5cf6",  
      ],
      chartConfig: {
        paid: { label: "Paid", color: "#3b82f6", fill: "#3b82f6" },
        unpaid: { label: "Unpaid", color: "#ef4444", fill: "#ef4444" },
        partial: { label: "Partial", color: "#f59e0b", fill: "#f59e0b" },
        processing: { label: "Processing", color: "#8b5cf6", fill: "#8b5cf6" },
        overdue: { label: "Overdue", color: "#ef4444", fill: "#ef4444" }
      }
    }
  },
  EXPENSE: {
    CATEGORY: {
      type: 'pie',
      colors: [
        "#3b82f6", // Blue
        "#8b5cf6", // Purple
        "#f59e0b", // Amber
        "#ec4899", // Pink
        "#10b981", // Emerald
        "#f97316", // Orange
        "#6366f1", // Indigo
        "#14b8a6", // Teal
        "#ef4444"  // Red
      ],
      chartConfig: {
        stationery: { label: 'expense.categories.stationery', color: "#3b82f6", fill: "#3b82f6" },
        utilities: { label: 'expense.categories.utilities', color: "#8b5cf6", fill: "#8b5cf6" },
        equipment: { label: 'expense.categories.equipment', color: "#f59e0b", fill: "#f59e0b" },
        maintenance: { label: 'expense.categories.maintenance', color: "#ec4899", fill: "#ec4899" },
        transportation: { label: 'expense.categories.transportation', color: "#10b981", fill: "#10b981" },
        events: { label: 'expense.categories.events', color: "#f97316", fill: "#f97316" },
        salaries: { label: 'expense.categories.salaries', color: "#6366f1", fill: "#6366f1" },
        food: { label: 'expense.categories.food', color: "#14b8a6", fill: "#14b8a6" },
        other: { label: 'expense.categories.other', color: "#ef4444", fill: "#ef4444" }
      }
    },
    STATUS: {
      type: 'bar',
      xAxisKey: 'name',
      bars: [
        { 
          dataKey: 'value', 
          name: 'expense.status', 
          color: '#3b82f6',
          fill: '#3b82f6'
        }
      ],
      chartConfig: {
        pending: { label: 'expense.status.pending', color: "#f59e0b", fill: "#f59e0b" },
        approved: { label: 'expense.status.approved', color: "#10b981", fill: "#10b981" },
        rejected: { label: 'expense.status.rejected', color: "#ef4444", fill: "#ef4444" },
        recorded: { label: 'expense.status.recorded', color: "#3b82f6", fill: "#3b82f6" }
      }
    }
  },
  REPORTS: {
    MONTHLY_COMPARISON: {
      type: 'bar',
      xAxisKey: 'month',
      bars: [
        { 
          dataKey: 'fee', 
          name: 'reports.feeAmount', 
          color: '#10b981',
          fill: '#10b981'
        },
        { 
          dataKey: 'expense', 
          name: 'reports.expenseAmount', 
          color: '#ef4444',
          fill: '#ef4444'
        },
        { 
          dataKey: 'profit', 
          name: 'reports.profitLoss', 
          color: '#3b82f6',
          fill: '#3b82f6'
        }
      ],
      chartConfig: {
        fee: { label: "reports.feeAmount", color: "#10b981", fill: "#10b981" },
        expense: { label: "reports.expenseAmount", color: "#ef4444", fill: "#ef4444" },
        profit: { label: "reports.profitLoss", color: "#3b82f6", fill: "#3b82f6" }
      }
    },
    FEE_VS_EXPENSE: {
      type: 'pie',
      colors: [
        "#10b981", // Green for fees
        "#ef4444"  // Red for expenses
      ],
      chartConfig: {
        fee: { label: "reports.feeCollection", color: "#10b981", fill: "#10b981" },
        expense: { label: "reports.expenses", color: "#ef4444", fill: "#ef4444" }
      }
    }
  },
 FEE: {
    COLLECTION_CHART: {
        type: 'bar',
        xAxisKey: 'month',
        bars: [
          { 
            dataKey: 'totalCollected', 
            name: 'fee.collection.totalCollected', 
            color: '#10b981',
            fill: '#10b981'
          },
          { 
            dataKey: 'transactions', 
            name: 'fee.collection.transactions', 
            color: '#3b82f6',
            fill: '#3b82f6'
          }
        ],
        chartConfig: {
          totalCollected: { label: "Total Collected", color: "#10b981", fill: "#10b981" },
          transactions: { label: "Transactions", color: "#3b82f6", fill: "#3b82f6" }
        }
      },
    STATUS_DISTRIBUTION: {
      type: 'pie',
      colors: [
        "#10b981", // Paid - Green
        "#f59e0b", // Partial - Amber
        "#ef4444", // Pending - Red
        "#8b5cf6", // Overdue - Purple
        "#6366f1"  // Waived - Indigo
      ],
      chartConfig: {
        paid: { label: "Paid", color: "#10b981", fill: "#10b981" },
        partial: { label: "Partial", color: "#f59e0b", fill: "#f59e0b" },
        pending: { label: "Pending", color: "#ef4444", fill: "#ef4444" },
        overdue: { label: "Overdue", color: "#8b5cf6", fill: "#8b5cf6" },
        waived: { label: "Waived", color: "#6366f1", fill: "#6366f1" }
      }
    }
  }
};

export const INPUT_STYLES = {
  base: "w-full py-3 border-0 border-b bg-transparent outline-none text-sm transition-colors duration-200 placeholder-gray-400 dark:placeholder-gray-500",
  light: "border-gray-300 text-gray-900 focus:border-blue-500",
  dark: "dark:border-gray-600 dark:text-gray-100 dark:focus:border-blue-400",
  focus: "focus:ring-0 focus:outline-none",
  rtl: (isRTL) => isRTL ? 'pr-12 pl-4' : 'pl-12 pr-4',
  icon: {
    base: "absolute inset-y-0 flex items-center pointer-events-none text-gray-400 dark:text-gray-500 z-10",
    position: (isRTL) => isRTL ? 'right-0 pr-4' : 'left-0 pl-4'
  }
};

export const BUTTON_STYLES = {
  base: "w-full py-3 px-4 rounded font-medium text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1",
  primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 dark:bg-blue-700 dark:hover:bg-blue-600 dark:focus:ring-blue-400",
  disabled: "bg-blue-400 text-white cursor-not-allowed dark:bg-blue-600"
};

export const CARD_STYLES = {
  base: "border-0 shadow-none bg-transparent",
  content: "p-0 space-y-6"
};

export const TEXT_STYLES = {
  welcome: {
    title: "text-2xl font-light text-gray-800 dark:text-gray-100 mb-2 tracking-wide",
    description: "text-gray-500 dark:text-gray-400 text-sm"
  },
  login: {
    title: "text-lg font-medium text-gray-900 dark:text-gray-100 mb-1",
    subtitle: "text-gray-500 dark:text-gray-400 text-xs"
  },
  label: "text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wide",
  error: "text-red-500 dark:text-red-400 text-xs mt-2",
  secure: "text-xs text-gray-400 dark:text-gray-500"
};

export const LAYOUT_STYLES = {
  container: "min-h-screen flex bg-white dark:bg-gray-900 transition-colors duration-200",
  leftSide: "hidden lg:flex flex-1 bg-gray-50 dark:bg-gray-800 items-center justify-center p-8 transition-colors duration-200",
  rightSide: "flex-1 flex items-center justify-center p-8 bg-white dark:bg-gray-900 transition-colors duration-200",
  formMaxWidth: "w-full max-w-md"
};

export const ICON_SIZES = {
  input: 18,
  profile: 24,
  user: 24
};

export const TABLE_STYLES = {
  CARD: {
    base: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white via-white to-gray-50/80 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900/80 backdrop-blur-sm",
    header: "pb-4 border-b border-gray-100 dark:border-gray-700",
    title: "flex items-center gap-3 text-xl font-bold text-gray-900 dark:text-white"
  },
  HEADER: {
    base: "bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-sm",
    row: "hover:bg-transparent border-b border-gray-200 dark:border-gray-700",
    cell: "font-semibold text-gray-900 dark:text-white py-4 text-xs"
  },
  BODY: {
    row: "border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50/80 dark:hover:bg-gray-700/50 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
  },
  EMPTY_STATE: {
    container: "py-12 text-center",
    icon: "w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4",
    title: "text-gray-500 dark:text-gray-400 font-medium text-lg mb-2",
    description: "text-sm text-gray-400 dark:text-gray-500"
  }
};

export const SETTINGS_CONSTANTS = {
  TABS: {
    PROFILE: 'profile',
    SECURITY: 'security',
    NOTIFICATIONS: 'notifications',
    LOGOUT: 'logout'
  },
  ANIMATION: {
    DURATION: 0.3,
    STAGGER: 0.1
  },
};

export const SIDEBAR_CONSTANTS = {
  WIDTH: CONSTANTS.SIDEBAR_WIDTH,
  ANIMATION: CONSTANTS.SIDEBAR_ANIMATION,
  BREAKPOINT: CONSTANTS.SIDEBAR_BREAKPOINT,
  KEYBOARD_SHORTCUT: CONSTANTS.SIDEBAR_KEYBOARD_SHORTCUT,
  STATES: SIDEBAR_STATES,
  VARIANTS: SIDEBAR_VARIANTS,
  COLLAPSIBLE: SIDEBAR_COLLAPSIBLE,
  COLORS: SIDEBAR_COLORS,
  ICON: ICON_CONFIG,
  LOGO: LOGO_CONFIG
};

export const LOGIN_CONSTANTS = {
  ANIMATIONS: LOGIN_ANIMATIONS,
  ANIMATION_CONFIG: ANIMATION_CONFIG,
  INPUT_STYLES: INPUT_STYLES,
  BUTTON_STYLES: BUTTON_STYLES,
  CARD_STYLES: CARD_STYLES,
  TEXT_STYLES: TEXT_STYLES,
  LAYOUT_STYLES: LAYOUT_STYLES,
  ICON_SIZES: ICON_SIZES
};

// Utility functions for dashboard
export const getTransactionStatusColor = (status) => {
  const colors = {
    completed: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300",
    approved: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/40 dark:text-blue-300",
    recorded: "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/40 dark:text-gray-300",
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300",
    overdue: "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/40 dark:text-red-300",
    processing: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/40 dark:text-purple-300",
    paid: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/40 dark:text-green-300"
  };
  return colors[status] || colors.pending;
};

export const getTransactionIcon = (type) => {
  const icons = {
    income: DollarSign,
    expense: CreditCard,
    salary: Users
  };
  return icons[type] || Receipt;
};

// Helper function to format Pakistani Rupees without symbol
export const formatPakistaniRupees = (amount) => {
  if (typeof amount === 'string' && (amount.includes('PKR') || amount.includes('$'))) {
    // Remove currency symbols if they exist
    amount = amount.replace(/PKR|\$|,/g, '').trim();
  }
  
  const numAmount = parseFloat(amount);
  if (isNaN(numAmount)) return amount;
  
  // Format with commas for thousands and no currency symbol
  return numAmount.toLocaleString('en-PK');
};

export default CONSTANTS;