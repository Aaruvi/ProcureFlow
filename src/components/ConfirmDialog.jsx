
import { AlertTriangle, X, Trash2 } from "lucide-react";
import "../styles/confirmDialog.css";

function ConfirmDialog({
  isOpen,
  title = "Confirm Delete",
  message = "Are you sure you want to delete this record?",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay">

      <div className="confirm-dialog">

        <button
          type="button"
          className="confirm-close"
          onClick={onCancel}
        >
          <X size={20} />
        </button>

        <div className="confirm-icon">
          <AlertTriangle size={30} />
        </div>

        <h2>{title}</h2>

        <p>{message}</p>

        <div className="confirm-actions">

          <button
            type="button"
            className="confirm-cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete-btn"
            onClick={onConfirm}
          >
            <Trash2 size={17} />
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ConfirmDialog;
