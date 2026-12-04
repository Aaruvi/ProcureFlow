
import { Pencil, Trash2, AlertTriangle, Package } from "lucide-react";

function InventoryTable({ items, onEdit, onDelete }) {
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  const getStockStatus = (item) => {
    if (item.quantity === 0) return "Out of Stock";
    if (item.quantity <= item.reorderLevel) return "Low Stock";
    return "In Stock";
  };

  return (
    <div className="inv-table-container">
      <table className="inv-table">
        <thead>
          <tr>
            <th>Item Details</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Supplier</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Stock Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="8" className="inv-empty">
                <Package size={30} />
                <p>No inventory items found.</p>
              </td>
            </tr>
          ) : (
            items.map((item) => {
              const status = getStockStatus(item);

              return (
                <tr key={item.id}>
                  <td>
                    <div className="inv-item-name">
                      <div className="inv-item-icon">
                        <Package size={19} />
                      </div>
                      <div>
                        <strong>{item.itemName}</strong>
                        <small>{item.id}</small>
                      </div>
                    </div>
                  </td>

                  <td>{item.sku}</td>
                  <td>{item.category}</td>
                  <td>{item.supplier}</td>

                  <td>
                    <strong>{item.quantity}</strong> {item.unit}
                    {status === "Low Stock" && (
                      <div className="inv-stock-warning">
                        <AlertTriangle size={13} />
                        Reorder: {item.reorderLevel}
                      </div>
                    )}
                  </td>

                  <td>{formatCurrency(item.unitPrice)}</td>

                  <td>
                    <span
                      className={`inv-status ${status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {status}
                    </span>
                  </td>

                  <td>
                    <div className="inv-actions">
                      <button
                        type="button"
                        className="inv-edit-btn"
                        onClick={() => onEdit(item)}
                        title="Edit item"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        className="inv-delete-btn"
                        onClick={() => onDelete(item.id)}
                        title="Delete item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default InventoryTable;
