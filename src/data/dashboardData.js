// src/data/dashboardData.js
export const ACCOUNTING_DATA = {
  recentTransactions: [
    {
      id: 1,
      transactionId: "TRX-2023-00125",
      type: "income",
      description: "Tuition Fee - Class 10A",
      amount: 1250.00,
      date: "2023-11-20",
      status: "completed",
      paymentMethod: "Bank Transfer"
    },
    {
      id: 2,
      transactionId: "TRX-2023-00124",
      type: "expense",
      description: "Office Supplies Purchase",
      amount: 850.50,
      date: "2023-11-19",
      status: "approved",
      paymentMethod: "Online"
    },
    {
      id: 3,
      transactionId: "TRX-2023-00123",
      type: "income",
      description: "Sports Fee Collection",
      amount: 420.00,
      date: "2023-11-18",
      status: "completed",
      paymentMethod: "Cash"
    },
    {
      id: 4,
      transactionId: "TRX-2023-00122",
      type: "salary",
      description: "Teacher Salary - Nov",
      amount: 1850.00,
      date: "2023-11-17",
      status: "completed",
      paymentMethod: "Bank Transfer"
    },
    {
      id: 5,
      transactionId: "TRX-2023-00121",
      type: "expense",
      description: "Internet Bill",
      amount: 350.00,
      date: "2023-11-16",
      status: "recorded",
      paymentMethod: "Online"
    }
  ],
  
  pendingDues: [
    {
      id: 1,
      studentName: "Ahmed Hassan",
      class: "Class 10A",
      dueAmount: 1250.00,
      dueDate: "2023-11-25",
      status: "overdue",
      daysOverdue: 5
    },
    {
      id: 2,
      studentName: "Sarah Mohammed",
      class: "Class 9B",
      dueAmount: 850.00,
      dueDate: "2023-11-30",
      status: "pending",
      daysOverdue: 0
    },
    {
      id: 3,
      studentName: "Omar Ali",
      class: "Class 8A",
      dueAmount: 1200.00,
      dueDate: "2023-11-28",
      status: "pending",
      daysOverdue: 0
    },
    {
      id: 4,
      studentName: "Fatima Khalid",
      class: "Class 7B",
      dueAmount: 950.00,
      dueDate: "2023-11-22",
      status: "overdue",
      daysOverdue: 3
    },
    {
      id: 5,
      studentName: "Yousef Ahmed",
      class: "Class 6A",
      dueAmount: 750.00,
      dueDate: "2023-11-29",
      status: "pending",
      daysOverdue: 0
    },
    {
      id: 6,
      studentName: "Ahmed Hassan",
      class: "Class 10A",
      dueAmount: 1250.00,
      dueDate: "2023-11-25",
      status: "overdue",
      daysOverdue: 5
    }
  ],
  
  monthlyTrend: [
    { month: "Jun", income: 45892.50, expense: 28750.25, profit: 17142.25 },
    { month: "May", income: 52000.00, expense: 31500.00, profit: 20500.00 },
    { month: "Apr", income: 45000.00, expense: 28500.00, profit: 16500.00 },
    { month: "Mar", income: 38000.00, expense: 24500.00, profit: 13500.00 },
    { month: "Feb", income: 42000.00, expense: 26500.00, profit: 15500.00 },
    { month: "Jan", income: 35000.00, expense: 22000.00, profit: 13000.00 }
  ]
};