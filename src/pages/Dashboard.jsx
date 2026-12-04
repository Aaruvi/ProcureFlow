
import {
  Users,
  ShoppingCart,
  Clock,
  IndianRupee,
  Package,
  FileCheck,
  Plus
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getData } from "../Services/storageService";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import StatCard from "../components/StatCard";
import RecentOrders from "../components/RecentOrders";

import {
  spendingData,
  recentOrders,
  supplierStats,
  recentActivities
} from "../data/dashboardData";

function Dashboard() {

    const [storedSuppliers, setStoredSuppliers] = useState(() =>
  getData("suppliers", null)
);

useEffect(() => {
  const refreshSuppliers = () => {
    setStoredSuppliers(getData("suppliers", null));
  };

  window.addEventListener("procureflow-storage", refreshSuppliers);

  return () => {
    window.removeEventListener(
      "procureflow-storage",
      refreshSuppliers
    );
  };
}, []);

const liveSupplierStats = storedSuppliers
  ? [
      {
        name: "Active Suppliers",
        value: storedSuppliers.filter(
          (supplier) => supplier.status === "Active"
        ).length,
      },
      {
        name: "Inactive Suppliers",
        value: storedSuppliers.filter(
          (supplier) => supplier.status === "Inactive"
        ).length,
      },
      {
        name: "New Suppliers",
        value: storedSuppliers.filter(
          (supplier) => supplier.status === "New"
        ).length,
      },
    ]
  : supplierStats;

  const navigate = useNavigate();

  // Calculate dashboard values dynamically

 const totalSuppliers = storedSuppliers
  ? storedSuppliers.length
  : supplierStats.reduce((total, item) => total + item.value, 0);

  const totalOrders = recentOrders.length;

  const pendingOrders = recentOrders.filter(
    order => order.status === "Pending"
  ).length;

  const totalSpending = recentOrders.reduce(
    (total, order) => total + order.amount, 0
  );

  const stats = [
    {
      title: "Total Suppliers",
      value: totalSuppliers,
      change: "+12.5%",
      description: "Compared to last month",
      icon: Users,
      color: "blue"
    },
    {
      title: "Purchase Orders",
      value: totalOrders,
      change: "+8.2%",
      description: "Recent orders",
      icon: ShoppingCart,
      color: "purple"
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      change: "Needs attention",
      description: "Awaiting approval",
      icon: Clock,
      color: "orange"
    },
    {
      title: "Total Spending",
      value: new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
      }).format(totalSpending),
      change: "+5.4%",
      description: "Recent order value",
      icon: IndianRupee,
      color: "green"
    }
  ];

  const supplierColors = ["#2878e5", "#f59e0b", "#16a34a"];

  const formatAmount = (value) =>
    `₹${(value / 1000).toFixed(0)}K`;

  return (
    <div className="dashboard">

      {/* PAGE HEADER */}

      <div className="page-heading">

        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back! Here's your procurement overview.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/orders")}
        >
          <Plus size={17} />
          Create Purchase Order
        </button>

      </div>

      {/* STATISTICS */}

      <div className="stats-grid">

        {stats.map((item) => (

          <StatCard
            key={item.title}
            {...item}
          />

        ))}

      </div>

      {/* CHARTS */}

      <div className="dashboard-grid">

        {/* SPENDING CHART */}

        <div className="content-card">

          <div className="section-heading">
            <div>
              <h3>Procurement Spending</h3>
              <p>Monthly spending overview</p>
            </div>

            <span className="chart-label">
              Yearly Overview
            </span>
          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={spendingData}>

                <defs>
                  <linearGradient
                    id="spendingGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#2878e5"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="95%"
                      stopColor="#2878e5"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e8edf5"
                />

                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tickFormatter={formatAmount}
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Spending"
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="spending"
                  stroke="#2878e5"
                  strokeWidth={3}
                  fill="url(#spendingGradient)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* SUPPLIER STATISTICS */}

        <div className="content-card">

          <h3>Supplier Statistics</h3>
          <p>Supplier distribution</p>

          <div className="supplier-chart">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={liveSupplierStats}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >

                  {supplierStats.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={supplierColors[index]}
                    />
                  ))}

                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

          <div className="supplier-total">
            <Users size={18} />
            <strong>{totalSuppliers}</strong>
            <span>Total Suppliers</span>
          </div>

        </div>

      </div>

      {/* RECENT ORDERS */}

      <RecentOrders orders={recentOrders} />

      {/* RECENT ACTIVITIES */}

      <div className="content-card activity-card">

        <div className="section-heading">
          <div>
            <h3>Recent Activities</h3>
            <p>Latest activities in your procurement system</p>
          </div>
        </div>

        <div className="activity-list">

          {recentActivities.map((activity, index) => (

            <div className="activity-item" key={index}>

              <div className="activity-icon">
                {index === 0 && <ShoppingCart size={18} />}
                {index === 1 && <Users size={18} />}
                {index === 2 && <FileCheck size={18} />}
                {index === 3 && <Package size={18} />}
              </div>

              <div className="activity-details">
                <strong>{activity.title}</strong>
                <p>{activity.description}</p>
              </div>

              <span className="activity-time">
                {activity.time}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;

