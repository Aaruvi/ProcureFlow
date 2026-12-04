
import { useMemo } from "react";
import {
  FileText,
  ShoppingCart,
  Package,
  IndianRupee,
  Download,
} from "lucide-react";

import ReportCharts from "../components/ReportCharts";
import { getData } from "../Services/storageService";
import "../styles/reports.css";

function Reports() {
  const orders = getData("purchaseOrders", []);
  const inventory = getData("inventory", []);
  const suppliers = getData("suppliers", []);

  // Calculate report summary
  const totalOrders = orders.length;

  const totalSpending = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

  const totalItems = inventory.length;

  const totalStock = inventory.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // Monthly spending data
  const spendingData = useMemo(() => {
    const months = [
      "Jan", "Feb", "Mar", "Apr",
      "May", "Jun", "Jul", "Aug",
      "Sep", "Oct", "Nov", "Dec",
    ];

    return months.map((month, index) => {
      const amount = orders
        .filter((order) => {
          if (!order.orderDate) return false;

          const date = new Date(order.orderDate + "T00:00:00");
          return date.getMonth() === index &&
            date.getFullYear() === new Date().getFullYear() &&
            order.status !== "Cancelled";
        })
        .reduce(
          (total, order) =>
            total + Number(order.totalAmount || 0),
          0
        );

      return { month, amount };
    });
  }, [orders]);

  // Purchase order status data
  const orderStatusData = useMemo(() => {
    const statuses = [
      "Draft",
      "Pending",
      "Approved",
      "Delivered",
      "Cancelled",
    ];

    return statuses
      .map((status) => ({
        name: status,
        value: orders.filter(
          (order) => order.status === status
        ).length,
      }))
      .filter((item) => item.value > 0);
  }, [orders]);

  // Inventory category data
  const inventoryCategoryData = useMemo(() => {
    const categoryMap = {};

    inventory.forEach((item) => {
      const category = item.category || "Other";

      categoryMap[category] =
        (categoryMap[category] || 0) +
        Number(item.quantity || 0);
    });

    return Object.entries(categoryMap).map(
      ([category, quantity]) => ({
        category,
        quantity,
      })
    );
  }, [inventory]);

  // Export report as CSV
  const exportCSV = () => {
    const rows = [
      ["Purchase Order ID", "Supplier", "Order Date", "Amount", "Status"],
      ...orders.map((order) => [
        order.id,
        order.supplier,
        order.orderDate,
        order.totalAmount,
        order.status,
      ]),
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ProcureFlow_Purchase_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      title: "Total Purchase Orders",
      value: totalOrders,
      icon: ShoppingCart,
      color: "blue",
    },
    {
      title: "Total Spending",
      value: `₹${totalSpending.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "green",
    },
    {
      title: "Inventory Items",
      value: totalItems,
      icon: Package,
      color: "orange",
    },
    {
      title: "Total Stock Quantity",
      value: totalStock,
      icon: FileText,
      color: "purple",
    },
  ];

  return (
    <div className="reports-page">

      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Analyze procurement spending, orders and inventory</p>
        </div>

        <button
          className="report-export-btn"
          onClick={exportCSV}
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="report-stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div className="report-stat-card" key={index}>
              <div className={`report-stat-icon ${stat.color}`}>
                <Icon size={22} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <ReportCharts
        spendingData={spendingData}
        orderStatusData={orderStatusData}
        inventoryCategoryData={inventoryCategoryData}
      />

      {/* Supplier Summary */}
      <div className="report-supplier-section">
        <h3>Supplier Summary</h3>

        <div className="supplier-report-grid">
          <div>
            <span>Total Suppliers</span>
            <strong>{suppliers.length}</strong>
          </div>

          <div>
            <span>Active Suppliers</span>
            <strong>
              {suppliers.filter(
                (supplier) => supplier.status === "Active"
              ).length}
            </strong>
          </div>

          <div>
            <span>Inactive Suppliers</span>
            <strong>
              {suppliers.filter(
                (supplier) => supplier.status === "Inactive"
              ).length}
            </strong>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Reports;
