
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, ShoppingCart } from "lucide-react";

import PurchaseOrderForm from "../components/PurchaseOrderForm";
import PurchaseOrderTable from "../components/PurchaseOrderTable";
import ConfirmDialog from "../components/ConfirmDialog";

import { initialPurchaseOrders } from "../data/purchaseOrderData";
import { initialRequests } from "../data/requestData";
import { getData, saveData } from "../Services/storageService";

import "../styles/purchaseOrders.css";

const STORAGE_KEY = "purchaseOrders";

function PurchaseOrders() {
  const [orders, setOrders] = useState(() =>
    getData(STORAGE_KEY, initialPurchaseOrders)
  );

  const [suppliers] = useState(() => getData("suppliers", []));
  const [requests] = useState(() =>
    getData("purchaseRequests", initialRequests)
  );

  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Delete confirmation state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    saveData(STORAGE_KEY, orders);
  }, [orders]);

  // Order statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const approvedOrders = orders.filter(
    (order) => order.status === "Approved"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const totalAmount = orders.reduce(
    (total, order) => total + Number(order.totalAmount || 0),
    0
  );

  // Search and filter
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(search) ||
        order.supplier.toLowerCase().includes(search) ||
        (order.requestId || "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, searchTerm, statusFilter]);

  // Generate next order ID
  const generateOrderId = () => {
    const highestNumber = orders.reduce((highest, order) => {
      const number = Number(order.id.replace("PO-", ""));
      return Math.max(highest, number || 0);
    }, 1000);

    return `PO-${highestNumber + 1}`;
  };

  const handleAddOrder = () => {
    setEditingOrder(null);
    setShowForm(true);
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  // Add or update order
  const handleSubmitOrder = (formData) => {
    if (editingOrder) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === editingOrder.id
            ? { ...order, ...formData }
            : order
        )
      );

      alert("Purchase order updated successfully!");
    } else {
      const newOrder = {
        id: generateOrderId(),
        ...formData,
        status: "Draft",
      };

      setOrders((prev) => [newOrder, ...prev]);

      alert("Purchase order created successfully!");
    }

    setShowForm(false);
    setEditingOrder(null);
  };

  // Open delete confirmation
  const handleDeleteOrder = (id) => {
    setSelectedOrderId(id);
    setConfirmOpen(true);
  };

  // Confirm and delete order
  const handleConfirmDelete = () => {
    setOrders((prev) =>
      prev.filter((order) => order.id !== selectedOrderId)
    );

    setConfirmOpen(false);
    setSelectedOrderId(null);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedOrderId(null);
  };

  // Change order status
  const handleStatusChange = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="purchase-orders-page">
      {/* Page Header */}
      <div className="po-page-header">
        <div>
          <h1>Purchase Orders</h1>
          <p>Manage and track all your purchase orders</p>
        </div>

        <button className="po-add-btn" onClick={handleAddOrder}>
          <Plus size={19} />
          Create Purchase Order
        </button>
      </div>

      {/* Statistics */}
      <div className="po-stats-grid">
        <div className="po-stat-card">
          <div className="po-stat-icon blue">
            <ShoppingCart size={22} />
          </div>
          <div>
            <p>Total Orders</p>
            <h2>{totalOrders}</h2>
          </div>
        </div>

        <div className="po-stat-card">
          <div className="po-stat-icon orange">
            <ShoppingCart size={22} />
          </div>
          <div>
            <p>Pending Orders</p>
            <h2>{pendingOrders}</h2>
          </div>
        </div>

        <div className="po-stat-card">
          <div className="po-stat-icon green">
            <ShoppingCart size={22} />
          </div>
          <div>
            <p>Approved Orders</p>
            <h2>{approvedOrders}</h2>
          </div>
        </div>

        <div className="po-stat-card">
          <div className="po-stat-icon purple">
            <ShoppingCart size={22} />
          </div>
          <div>
            <p>Delivered Orders</p>
            <h2>{deliveredOrders}</h2>
          </div>
        </div>
      </div>

      {/* Total Order Value */}
      <div className="po-total-value">
        <div>
          <p>Total Purchase Order Value</p>
          <h2>{formatCurrency(totalAmount)}</h2>
        </div>
        <ShoppingCart size={30} />
      </div>

      {/* Search and Filter */}
      <div className="po-toolbar">
        <div className="po-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search order ID or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="po-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Draft">Draft</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Purchase Order Table */}
      <div className="po-list-section">
        <div className="po-section-header">
          <div>
            <h2>All Purchase Orders</h2>
            <p>{filteredOrders.length} orders found</p>
          </div>
        </div>

        <PurchaseOrderTable
          orders={filteredOrders}
          onEdit={handleEditOrder}
          onDelete={handleDeleteOrder}
          onStatusChange={handleStatusChange}
        />
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <PurchaseOrderForm
          initialData={editingOrder}
          suppliers={suppliers}
          requests={requests}
          onSubmit={handleSubmitOrder}
          onCancel={() => {
            setShowForm(false);
            setEditingOrder(null);
          }}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Purchase Order"
        message={`Are you sure you want to delete ${selectedOrderId || "this order"}? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default PurchaseOrders;
