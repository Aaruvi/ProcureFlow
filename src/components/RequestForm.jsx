
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  itemName: "",
  department: "IT",
  quantity: 1,
  estimatedPrice: "",
  priority: "Medium",
  requestedBy: "",
};

function RequestForm({ request, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (request) {
      setFormData({
        itemName: request.itemName || "",
        department: request.department || "IT",
        quantity: request.quantity || 1,
        estimatedPrice: request.estimatedPrice || "",
        priority: request.priority || "Medium",
        requestedBy: request.requestedBy || "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [request]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...formData,
      quantity: Number(formData.quantity),
      estimatedPrice: Number(formData.estimatedPrice),
    });
  };

  return (
    <div className="request-modal-overlay">
      <div className="request-modal">
        <div className="request-modal-header">
          <div>
            <h2>{request ? "Edit Request" : "Create Purchase Request"}</h2>
            <p>Enter the purchase request details.</p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onCancel}
            aria-label="Close form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="request-form-grid">
            <div className="form-group">
              <label>Item / Product Name *</label>
              <input
                type="text"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                placeholder="Example: Laptop"
                required
              />
            </div>

            <div className="form-group">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Estimated Price (₹) *</label>
              <input
                type="number"
                name="estimatedPrice"
                min="1"
                value={formData.estimatedPrice}
                onChange={handleChange}
                placeholder="Enter total estimated price"
                required
              />
            </div>

            <div className="form-group">
              <label>Priority *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="form-group">
              <label>Requested By *</label>
              <input
                type="text"
                name="requestedBy"
                value={formData.requestedBy}
                onChange={handleChange}
                placeholder="Enter requester name"
                required
              />
            </div>
          </div>

          <div className="request-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {request ? "Update Request" : "Submit Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RequestForm;
