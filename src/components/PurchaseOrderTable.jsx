
import { Pencil, Trash2, Eye } from "lucide-react";

function PurchaseOrderTable({ orders, onEdit, onDelete, onStatusChange }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  return (
    <div className="po-table-container">
      <table className="po-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Supplier</th>
            <th>Request ID</th>
            <th>Order Date</th>
            <th>Delivery Date</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="8" className="po-empty">
                No purchase orders found.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id}>
                <td className="po-order-id">{order.id}</td>
                <td>{order.supplier}</td>
                <td>{order.requestId || "—"}</td>
                <td>{order.orderDate}</td>
                <td>{order.deliveryDate}</td>
                <td>{formatCurrency(order.totalAmount)}</td>

                <td>
                  <select
                    className={`po-status-select ${order.status.toLowerCase()}`}
                    value={order.status}
                    onChange={(e) =>
                      onStatusChange(order.id, e.target.value)
                    }
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td>
                  <div className="po-actions">
                    <button
                      type="button"
                      className="po-edit-btn"
                      onClick={() => onEdit(order)}
                      title="Edit order"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className="po-delete-btn"
                      onClick={() => onDelete(order.id)}
                      title="Delete order"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PurchaseOrderTable;
