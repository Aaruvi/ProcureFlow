
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Package,
  AlertTriangle,
  IndianRupee,
} from "lucide-react";

import InventoryForm from "../components/InventoryForm";
import InventoryTable from "../components/InventoryTable";
import ConfirmDialog from "../components/ConfirmDialog";

import { initialInventory } from "../data/inventoryData";
import { getData, saveData } from "../Services/storageService";

import "../styles/inventory.css";

const STORAGE_KEY = "inventory";

function Inventory() {
  const [items, setItems] = useState(() =>
    getData(STORAGE_KEY, initialInventory)
  );

  const [suppliers] = useState(() => getData("suppliers", []));

  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Delete confirmation state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);

  // Save inventory data
  useEffect(() => {
    saveData(STORAGE_KEY, items);
  }, [items]);

  // Inventory statistics
  const totalItems = items.length;

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const lowStockItems = items.filter(
    (item) => item.quantity > 0 && item.quantity <= item.reorderLevel
  ).length;

  const outOfStockItems = items.filter(
    (item) => item.quantity === 0
  ).length;

  const totalStockValue = items.reduce(
    (total, item) =>
      total + Number(item.quantity) * Number(item.unitPrice),
    0
  );

  // Search and filter
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.itemName.toLowerCase().includes(search) ||
        item.sku.toLowerCase().includes(search) ||
        item.supplier.toLowerCase().includes(search);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const status =
        item.quantity === 0
          ? "Out of Stock"
          : item.quantity <= item.reorderLevel
            ? "Low Stock"
            : "In Stock";

      const matchesStatus =
        statusFilter === "All" || status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, searchTerm, categoryFilter, statusFilter]);

  // Generate inventory ID
  const generateInventoryId = () => {
    const highestNumber = items.reduce((highest, item) => {
      const number = Number(item.id.replace("INV-", ""));
      return Math.max(highest, number || 0);
    }, 1000);

    return `INV-${highestNumber + 1}`;
  };

  // Add item
  const handleAddItem = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  // Edit item
  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  // Add or update item
  const handleSubmitItem = (formData) => {
    const duplicateSku = items.some(
      (item) =>
        item.sku.toLowerCase() === formData.sku.toLowerCase() &&
        item.id !== editingItem?.id
    );

    if (duplicateSku) {
      alert("This SKU already exists. Please use a unique SKU.");
      return;
    }

    if (editingItem) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...formData }
            : item
        )
      );

      alert("Inventory item updated successfully!");
    } else {
      const newItem = {
        id: generateInventoryId(),
        ...formData,
      };

      setItems((prev) => [newItem, ...prev]);

      alert("Inventory item added successfully!");
    }

    setShowForm(false);
    setEditingItem(null);
  };

  // Open delete confirmation
  const handleDeleteItem = (id) => {
    setSelectedItemId(id);
    setConfirmOpen(true);
  };

  // Confirm and delete item
  const handleConfirmDelete = () => {
    setItems((prev) =>
      prev.filter((item) => item.id !== selectedItemId)
    );

    setConfirmOpen(false);
    setSelectedItemId(null);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedItemId(null);
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="inventory-page">
      {/* Header */}
      <div className="inv-page-header">
        <div>
          <h1>Inventory Management</h1>
          <p>Monitor and manage your stock efficiently</p>
        </div>

        <button className="inv-add-btn" onClick={handleAddItem}>
          <Plus size={19} />
          Add Inventory Item
        </button>
      </div>

      {/* Statistics */}
      <div className="inv-stats-grid">
        <div className="inv-stat-card">
          <div className="inv-stat-icon blue">
            <Package size={23} />
          </div>
          <div>
            <p>Total Products</p>
            <h2>{totalItems}</h2>
          </div>
        </div>

        <div className="inv-stat-card">
          <div className="inv-stat-icon green">
            <Package size={23} />
          </div>
          <div>
            <p>Total Stock Quantity</p>
            <h2>{totalQuantity}</h2>
          </div>
        </div>

        <div className="inv-stat-card">
          <div className="inv-stat-icon orange">
            <AlertTriangle size={23} />
          </div>
          <div>
            <p>Low Stock Items</p>
            <h2>{lowStockItems}</h2>
          </div>
        </div>

        <div className="inv-stat-card">
          <div className="inv-stat-icon red">
            <AlertTriangle size={23} />
          </div>
          <div>
            <p>Out of Stock</p>
            <h2>{outOfStockItems}</h2>
          </div>
        </div>
      </div>

      {/* Stock Value */}
      <div className="inv-stock-value">
        <div>
          <p>Total Inventory Value</p>
          <h2>{formatCurrency(totalStockValue)}</h2>
        </div>
        <IndianRupee size={30} />
      </div>

      {/* Search and Filters */}
      <div className="inv-toolbar">
        <div className="inv-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search item, SKU or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="inv-filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Stationery">Stationery</option>
          <option value="Equipment">Equipment</option>
          <option value="Other">Other</option>
        </select>

        <select
          className="inv-filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Stock Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>

      {/* Inventory Table */}
      <div className="inv-list-section">
        <div className="inv-section-header">
          <div>
            <h2>Inventory Items</h2>
            <p>{filteredItems.length} items found</p>
          </div>
        </div>

        <InventoryTable
          items={filteredItems}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
        />
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <InventoryForm
          initialData={editingItem}
          suppliers={suppliers}
          onSubmit={handleSubmitItem}
          onCancel={() => {
            setShowForm(false);
            setEditingItem(null);
          }}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Inventory Item"
        message={`Are you sure you want to delete ${selectedItemId || "this inventory item"}? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default Inventory;
