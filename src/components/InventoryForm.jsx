
import { useState } from "react";

function InventoryForm({ initialData, suppliers, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    itemName: initialData?.itemName || "",
    sku: initialData?.sku || "",
    category: initialData?.category || "Electronics",
    quantity: initialData?.quantity ?? "",
    unit: initialData?.unit || "Pieces",
    reorderLevel: initialData?.reorderLevel ?? "",
    unitPrice: initialData?.unitPrice ?? "",
    supplier: initialData?.supplier || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      Number(formData.quantity) < 0 ||
      Number(formData.reorderLevel) < 0 ||
      Number(formData.unitPrice) <= 0
    ) {
      alert("Please enter valid quantity, reorder level and price.");
      return;
    }

    onSubmit({
      ...formData,
      quantity: Number(formData.quantity),
      reorderLevel: Number(formData.reorderLevel),
      unitPrice: Number(formData.unitPrice)
    });
  };

  return (
    <div className="inv-modal-overlay">
      <div className="inv-modal">
        <h2>{initialData ? "Edit Inventory Item" : "Add Inventory Item"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="inv-form-grid">

            <div className="inv-form-group">
              <label>Item Name</label>
              <input
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                placeholder="Enter item name"
                required
              />
            </div>

            <div className="inv-form-group">
              <label>SKU</label>
              <input
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="Example: ELEC-001"
                required
              />
            </div>

            <div className="inv-form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Stationery</option>
                <option>Equipment</option>
                <option>Other</option>
              </select>
            </div>

            <div className="inv-form-group">
              <label>Supplier</label>
              <select
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                required
              >
                <option value="">Select Supplier</option>
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.name}>
                    {supplier.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="inv-form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                min="0"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="inv-form-group">
              <label>Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
              >
                <option>Pieces</option>
                <option>Boxes</option>
                <option>Packets</option>
                <option>Kg</option>
                <option>Litres</option>
              </select>
            </div>

            <div className="inv-form-group">
              <label>Reorder Level</label>
              <input
                type="number"
                name="reorderLevel"
                min="0"
                value={formData.reorderLevel}
                onChange={handleChange}
                required
              />
            </div>

            <div className="inv-form-group">
              <label>Unit Price (₹)</label>
              <input
                type="number"
                name="unitPrice"
                min="0.01"
                step="0.01"
                value={formData.unitPrice}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="inv-form-actions">
            <button type="button" onClick={onCancel} className="inv-cancel-btn">
              Cancel
            </button>

            <button type="submit" className="inv-submit-btn">
              {initialData ? "Update Item" : "Add Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InventoryForm;
