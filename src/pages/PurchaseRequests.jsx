
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

import RequestForm from "../components/RequestForm";
import RequestTable from "../components/RequestTable";
import ConfirmDialog from "../components/ConfirmDialog";

import { initialRequests } from "../data/requestData";
import { getData, saveData } from "../Services/storageService";

import "../styles/requests.css";

const STORAGE_KEY = "purchaseRequests";

function PurchaseRequests() {
  const [requests, setRequests] = useState(() =>
    getData(STORAGE_KEY, initialRequests)
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);

  // Delete confirmation dialog state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);

  useEffect(() => {
    saveData(STORAGE_KEY, requests);
  }, [requests]);

  // Summary counts
  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  // Search and filters
  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        request.id.toLowerCase().includes(search) ||
        request.itemName.toLowerCase().includes(search) ||
        request.department.toLowerCase().includes(search) ||
        request.requestedBy.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        request.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        request.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [requests, searchTerm, statusFilter, priorityFilter]);

  // Generate the next request ID
  const createRequestId = () => {
    const highestNumber = requests.reduce((highest, request) => {
      const number = Number(request.id.replace("PR-", ""));
      return Math.max(highest, number || 0);
    }, 1000);

    return `PR-${highestNumber + 1}`;
  };

  // Add or update request
  const handleSubmit = (formData) => {
    if (editingRequest) {
      const updatedRequests = requests.map((request) =>
        request.id === editingRequest.id
          ? { ...request, ...formData }
          : request
      );

      setRequests(updatedRequests);
    } else {
      const newRequest = {
        id: createRequestId(),
        ...formData,
        status: "Pending",
        requestDate: new Date().toISOString().slice(0, 10),
      };

      setRequests((previous) => [newRequest, ...previous]);
    }

    setShowForm(false);
    setEditingRequest(null);
  };

  const handleEdit = (request) => {
    setEditingRequest(request);
    setShowForm(true);
  };

  // Open confirmation dialog
  const handleDelete = (id) => {
    setSelectedRequestId(id);
    setConfirmOpen(true);
  };

  // Delete after confirmation
  const handleConfirmDelete = () => {
    setRequests((previous) =>
      previous.filter(
        (request) => request.id !== selectedRequestId
      )
    );

    setConfirmOpen(false);
    setSelectedRequestId(null);
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedRequestId(null);
  };

  const handleStatusChange = (id, newStatus) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  const handleAddClick = () => {
    setEditingRequest(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingRequest(null);
  };

  return (
    <div className="requests-page">
      <div className="page-heading">
        <div>
          <h1>Purchase Requests</h1>
          <p>Create and manage purchase requests from departments.</p>
        </div>

        <button
          className="primary-button"
          onClick={handleAddClick}
        >
          <Plus size={18} />
          Create Request
        </button>
      </div>

      {/* Summary cards */}
      <div className="request-summary-grid">
        <div className="request-summary-card">
          <div className="request-summary-icon blue">
            <ClipboardList size={22} />
          </div>
          <div>
            <p>Total Requests</p>
            <h2>{requests.length}</h2>
          </div>
        </div>

        <div className="request-summary-card">
          <div className="request-summary-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="request-summary-card">
          <div className="request-summary-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <p>Approved</p>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="request-summary-card">
          <div className="request-summary-icon red">
            <XCircle size={22} />
          </div>
          <div>
            <p>Rejected</p>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </div>

      {/* Request table section */}
      <div className="request-content-card">
        <div className="request-toolbar">
          <div className="request-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search request ID, item, department..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          <select
            className="request-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            className="request-filter"
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value)
            }
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <p className="request-results">
          Showing {filteredRequests.length} of {requests.length} requests
        </p>

        <RequestTable
          requests={filteredRequests}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      </div>

      {showForm && (
        <RequestForm
          request={editingRequest}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Purchase Request"
        message="Are you sure you want to delete this purchase request? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
}

export default PurchaseRequests;
