
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Users, UserCheck, UserX } from "lucide-react";

import SupplierForm from "../components/SupplierForm";
import SupplierTable from "../components/SupplierTable";
import ConfirmDialog from "../components/ConfirmDialog";

import { initialSuppliers } from "../data/supplierData";
import { getData, saveData } from "../Services/storageService";

import "../styles/suppliers.css";

const STORAGE_KEY = "suppliers";

function Suppliers() {
  const [suppliers, setSuppliers] = useState(() =>
    getData(STORAGE_KEY, initialSuppliers)
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);

  // Delete confirmation dialog state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedSupplierId, setSelectedSupplierId] = useState(null);

  useEffect(() => {
    saveData(STORAGE_KEY, suppliers);
  }, [suppliers]);

  const activeCount = suppliers.filter(
    (supplier) => supplier.status === "Active"
  ).length;

  const inactiveCount = suppliers.filter(
    (supplier) => supplier.status === "Inactive"
  ).length;

  const newCount = suppliers.filter(
    (supplier) => supplier.status === "New"
  ).length;

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        supplier.name.toLowerCase().includes(search) ||
        supplier.email.toLowerCase().includes(search) ||
        supplier.category.toLowerCase().includes(search) ||
        supplier.id.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        supplier.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [suppliers, searchTerm, statusFilter]);

  const createSupplierId = () => {
    const nextNumber = Date.now().toString().slice(-6);
    return `SUP-${nextNumber}`;
  };

  // Add or update supplier
  const handleSubmit = (formData) => {
    if (editingSupplier) {
      const updatedSuppliers = suppliers.map((supplier) =>
        supplier.id === editingSupplier.id
          ? { ...supplier, ...formData }
          : supplier
      );

      setSuppliers(updatedSuppliers);
    } else {
      const newSupplier = {
        id: createSupplierId(),
        ...formData,
      };

      setSuppliers((previous) => [newSupplier, ...previous]);
    }

    setShowForm(false);
    setEditingSupplier(null);
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setShowForm(true);
  };

  // Open confirmation dialog
  const handleDelete = (id) => {
    setSelectedSupplierId(id);
    setConfirmOpen(true);
  };

  // Delete only after confirmation
  const handleConfirmDelete = () => {
    setSuppliers((previous) =>
      previous.filter(
        (supplier) => supplier.id !== selectedSupplierId
      )
    );

    setConfirmOpen(false);
    setSelectedSupplierId(null);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedSupplierId(null);
  };

  const handleAddClick = () => {
    setEditingSupplier(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSupplier(null);
  };

  return (
    <div className="suppliers-page">
      <div className="page-heading">
        <div>
          <h1>Supplier Management</h1>
          <p>Manage your suppliers and supplier information.</p>
        </div>

        <button
          className="primary-button add-supplier-button"
          onClick={handleAddClick}
        >
          <Plus size={18} />
          Add Supplier
        </button>
      </div>

      <div className="supplier-summary-grid">
        <div className="supplier-summary-card">
          <div className="summary-icon blue">
            <Users size={22} />
          </div>
          <div>
            <p>Total Suppliers</p>
            <h2>{suppliers.length}</h2>
          </div>
        </div>

        <div className="supplier-summary-card">
          <div className="summary-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <p>Active Suppliers</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="supplier-summary-card">
          <div className="summary-icon red">
            <UserX size={22} />
          </div>
          <div>
            <p>Inactive Suppliers</p>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        <div className="supplier-summary-card">
          <div className="summary-icon purple">
            <Plus size={22} />
          </div>
          <div>
            <p>New Suppliers</p>
            <h2>{newCount}</h2>
          </div>
        </div>
      </div>

      <div className="supplier-content-card">
        <div className="supplier-toolbar">
          <div className="supplier-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, email, category or ID..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          <select
            className="supplier-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="New">New</option>
          </select>
        </div>

        <div className="supplier-results">
          Showing {filteredSuppliers.length} of {suppliers.length} suppliers
        </div>

        <SupplierTable
          suppliers={filteredSuppliers}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {showForm && (
        <SupplierForm
          supplier={editingSupplier}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Supplier"
        message="Are you sure you want to delete this supplier? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default Suppliers;
