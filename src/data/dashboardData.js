
export const dashboardStats = [
  {
    title: "Total Suppliers",
    value: 128,
    change: "+12.5%",
    description: "Compared to last month",
    color: "blue"
  },
  {
    title: "Purchase Orders",
    value: 245,
    change: "+8.2%",
    description: "Compared to last month",
    color: "purple"
  },
  {
    title: "Pending Requests",
    value: 18,
    change: "Needs attention",
    description: "Waiting for approval",
    color: "orange"
  },
  {
    title: "Total Spending",
    value: 845000,
    change: "+5.4%",
    description: "Compared to last month",
    color: "green"
  }
];

export const spendingData = [
  { month: "Jan", spending: 45000 },
  { month: "Feb", spending: 62000 },
  { month: "Mar", spending: 55000 },
  { month: "Apr", spending: 78000 },
  { month: "May", spending: 68000 },
  { month: "Jun", spending: 95000 },
  { month: "Jul", spending: 85000 },
  { month: "Aug", spending: 110000 },
  { month: "Sep", spending: 92000 },
  { month: "Oct", spending: 125000 },
  { month: "Nov", spending: 115000 },
  { month: "Dec", spending: 150000 }
];

export const recentOrders = [
  {
    id: "PO-1001",
    supplier: "Tech Solutions Ltd",
    date: "02 Dec 2026",
    amount: 45000,
    status: "Approved"
  },
  {
    id: "PO-1002",
    supplier: "Global Office Supplies",
    date: "01 Dec 2026",
    amount: 28000,
    status: "Pending"
  },
  {
    id: "PO-1003",
    supplier: "ABC Electronics",
    date: "30 Nov 2026",
    amount: 75000,
    status: "Delivered"
  },
  {
    id: "PO-1004",
    supplier: "Smart Furniture",
    date: "29 Nov 2026",
    amount: 32000,
    status: "Approved"
  },
  {
    id: "PO-1005",
    supplier: "Digital World",
    date: "28 Nov 2026",
    amount: 52000,
    status: "Pending"
  }
];

export const supplierStats = [
  { name: "Active Suppliers", value: 98 },
  { name: "Inactive Suppliers", value: 20 },
  { name: "New Suppliers", value: 10 }
];

export const recentActivities = [
  {
    title: "Purchase order created",
    description: "PO-1001 was created for Tech Solutions Ltd",
    time: "10 minutes ago"
  },
  {
    title: "Supplier registered",
    description: "ABC Electronics added as a supplier",
    time: "1 hour ago"
  },
  {
    title: "Request approved",
    description: "PR-1003 was approved by Admin",
    time: "3 hours ago"
  },
  {
    title: "Inventory updated",
    description: "Laptop stock quantity updated",
    time: "Yesterday"
  }
];
