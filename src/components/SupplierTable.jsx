
import { Pencil, Trash2 } from "lucide-react";

function SupplierTable({ suppliers, onEdit, onDelete }) {
  return (
    <div className="supplier-table-wrapper">
      <table className="supplier-table">
        <thead>
          <tr>
            <th>Supplier ID</th>
            <th>Supplier Name</th>
            <th>Category</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {suppliers.length > 0 ? (
            suppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td className="supplier-id">{supplier.id}</td>
                <td className="supplier-name">{supplier.name}</td>
                <td>{supplier.category}</td>
                <td>{supplier.email}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.location}</td>
                <td>
                  <span
                    className={`status-badge ${supplier.status.toLowerCase()}`}
                  >
                    {supplier.status}
                  </span>
                </td>
                <td>
                  <div className="supplier-actions">
                    <button
                      className="edit-button"
                      onClick={() => onEdit(supplier)}
                      title="Edit supplier"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => onDelete(supplier.id)}
                      title="Delete supplier"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="empty-table">
                No suppliers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SupplierTable;
