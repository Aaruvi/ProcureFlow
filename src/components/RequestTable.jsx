
import { Pencil, Trash2 } from "lucide-react";

function RequestTable({ requests, onEdit, onDelete, onStatusChange }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="request-table-wrapper">
      <table className="request-table">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Item Name</th>
            <th>Department</th>
            <th>Quantity</th>
            <th>Estimated Price</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Requested By</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {requests.length > 0 ? (
            requests.map((request) => (
              <tr key={request.id}>
                <td className="request-id">{request.id}</td>
                <td className="request-item">{request.itemName}</td>
                <td>{request.department}</td>
                <td>{request.quantity}</td>
                <td>{formatCurrency(request.estimatedPrice)}</td>

                <td>
                  <span
                    className={`priority-badge ${request.priority.toLowerCase()}`}
                  >
                    {request.priority}
                  </span>
                </td>

                <td>
                  <select
                    className={`request-status-select ${request.status.toLowerCase()}`}
                    value={request.status}
                    onChange={(event) =>
                      onStatusChange(request.id, event.target.value)
                    }
                    aria-label={`Status for ${request.id}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>

                <td>{request.requestedBy}</td>
                <td>{request.requestDate}</td>

                <td>
                  <div className="request-actions">
                    <button
                      className="edit-button"
                      onClick={() => onEdit(request)}
                      title="Edit request"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => onDelete(request.id)}
                      title="Delete request"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="10" className="empty-table">
                No purchase requests found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RequestTable;
