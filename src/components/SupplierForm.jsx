
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  name: "",
  category: "IT Equipment",
  email: "",
  phone: "",
  location: "",
  status: "Active",
};

function SupplierForm({ supplier, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (supplier) {
      setFormData({
        name: supplier.name || "",
        category: supplier.category || "IT Equipment",
        email: supplier.email || "",
        phone: supplier.phone || "",
        location: supplier.location || "",
        status: supplier.status || "Active",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [supplier]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="supplier-modal-overlay">
      <div className="supplier-modal">
        <div className="supplier-modal-header">
          <div>
            <h2>{supplier ? "Edit Supplier" : "Add New Supplier"}</h2>
            <p>Enter the supplier information below.</p>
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
          <div className="supplier-form-grid">
            <div className="form-group">
              <label>Supplier Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter supplier name"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option>IT Equipment</option>
                <option>Office Supplies</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Services</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="supplier@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </div>

            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Active</option>
                <option>Inactive</option>
                <option>New</option>
              </select>
            </div>
          </div>

          <div className="supplier-form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {supplier ? "Update Supplier" : "Save Supplier"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SupplierForm;
