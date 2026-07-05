export const employees = [
  {
    id: "EMP-001",
    name: "Jane Doe",
    department: "Engineering",
    salary: "$95,000",
    ptoBalance: "14 days",
    sickLeaveBalance: "5 days",
    lastPayslip: { date: "2026-06-30", netPay: "$2,854.12", status: "Deposited" },
    directDeposit: { bank: "Chase Bank", last4: "9876" }
  },
  {
    id: "EMP-002",
    name: "John Smith",
    department: "Marketing",
    salary: "$82,000",
    ptoBalance: "8 days",
    sickLeaveBalance: "2 days",
    lastPayslip: { date: "2026-06-30", netPay: "$2,450.00", status: "Deposited" },
    directDeposit: { bank: "Bank of America", last4: "1122" }
  },
  {
    id: "EMP-003",
    name: "Alice Johnson",
    department: "Sales",
    salary: "$110,000",
    ptoBalance: "21 days",
    sickLeaveBalance: "10 days",
    lastPayslip: { date: "2026-06-30", netPay: "$3,210.50", status: "Deposited" },
    directDeposit: { bank: "Wells Fargo", last4: "4455" }
  },
  {
    id: "EMP-004",
    name: "Robert Brown",
    department: "Design",
    salary: "$75,000",
    ptoBalance: "5 days",
    sickLeaveBalance: "1 day",
    lastPayslip: { date: "2026-06-30", netPay: "$2,200.75", status: "Deposited" },
    directDeposit: { bank: "CitiBank", last4: "3333" }
  },
  {
    id: "EMP-005",
    name: "Emily Davis",
    department: "Engineering",
    salary: "$105,000",
    ptoBalance: "18 days",
    sickLeaveBalance: "7 days",
    lastPayslip: { date: "2026-06-30", netPay: "$3,100.00", status: "Deposited" },
    directDeposit: { bank: "Capital One", last4: "7777" }
  }
];

export const hrReps = [
  {
    id: "HR-001",
    name: "Sarah Connor",
    title: "HR Manager",
    companyStats: {
      totalEmployees: 412,
      activeDepartments: 8,
      openRoles: 15
    },
    upcomingHolidays: ["July 4th - Independence Day", "September 7th - Labor Day"],
    payrollProcessingDate: "2026-07-12"
  },
  {
    id: "HR-002",
    name: "Michael Scott",
    title: "Benefits Coordinator",
    companyStats: {
      totalEmployees: 412,
      activeDepartments: 8,
      openRoles: 15
    },
    upcomingHolidays: ["July 4th - Independence Day", "September 7th - Labor Day"],
    payrollProcessingDate: "2026-07-12"
  },
  {
    id: "HR-003",
    name: "Linda Martin",
    title: "Payroll Specialist",
    companyStats: {
      totalEmployees: 412,
      activeDepartments: 8,
      openRoles: 15
    },
    upcomingHolidays: ["July 4th - Independence Day", "September 7th - Labor Day"],
    payrollProcessingDate: "2026-07-12"
  }
];

export const adminData = {
  id: "ADMIN-001",
  name: "System Admin",
  systemUptime: "99.98%",
  activeSessions: 45,
  agentQueriesToday: 128,
  unresolvedTickets: 2,
  databaseStatus: "Healthy",
  lastBackup: "2026-07-04 23:00 UTC"
};
