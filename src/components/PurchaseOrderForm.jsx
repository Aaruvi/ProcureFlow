
import { useState } from "react";

function PurchaseOrderForm({
  initialData,
  suppliers,
  requests,
  onSubmit,
  onCancel
}) {
  const [formData, setFormData] = useState({
    supplier: initialData?.supplier || "",
    requestId: initialData?.requestId || "",
    orderDate: initialData?.orderDate || "",
    deliveryDate: initialData?.deliveryDate || "",
    totalAmount: initialData?.totalAmount || "",
    paymentTerms: initialData?.paymentTerms || "Net 30",
    description: initialData?.description || ""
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

    if (formData.deliveryDate < formData.orderDate) {
      alert("Delivery date cannot be before order date.");
      return;
    }

    onSubmit({
      ...formData,
      totalAmount: Number(formData.totalAmount)
    });
  };

  return (
    <div className="po-modal-overlay">
      <div className="po-modal">
        <h2>{initialData ? "Edit Purchase Order" : "Create Purchase Order"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="po-form-grid">

            <div className="po-form-group">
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

            <div className="po-form-group">
              <label>Purchase Request</label>
              <select
                name="requestId"
                value={formData.requestId}
                onChange={handleChange}
              >
                <option value="">No linked request</option>
                {requests
                  .filter((request) => request.status === "Approved")
                  .map((request) => (
                    <option key={request.id} value={request.id}>
                      {request.id} - {request.itemName}
                    </option>
                  ))}
              </select>
            </div>

            <div className="po-form-group">
              <label>Order Date</label>
              <input
                type="date"
                name="orderDate"
                value={formData.orderDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="po-form-group">
              <label>Expected Delivery Date</label>
              <input
                type="date"
                name="deliveryDate"
                value={formData.deliveryDate}
                onChange={handleChange}
                min={formData.orderDate || undefined}
                required
              />
            </div>

            <div className="po-form-group">
              <label>Total Amount (₹)</label>
              <input
                type="number"
                name="totalAmount"
                min="1"
                value={formData.totalAmount}
                onChange={handleChange}
                placeholder="Enter total amount"
                required
              />
            </div>

            <div className="po-form-group">
              <label>Payment Terms</label>
              <select
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleChange}
              >
                <option value="Advance">Advance</option>
                <option value="Net 15">Net 15</option>
                <option value="Net 30">Net 30</option>
                <option value="Net 45">Net 45</option>
              </select>
            </div>

            <div className="po-form-group po-full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter order description"
                rows="3"
              />
            </div>

          </div>

          <div className="po-form-actions">
            <button type="button" onClick={onCancel} className="po-cancel-btn">
              Cancel
            </button>

            <button type="submit" className="po-submit-btn">
              {initialData ? "Update Order" : "Create Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PurchaseOrderForm;
