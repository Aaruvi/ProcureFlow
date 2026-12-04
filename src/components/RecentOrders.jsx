
import { useNavigate } from "react-router-dom";

function RecentOrders({ orders }) {

  const navigate = useNavigate();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="content-card orders-card">

      <div className="section-heading">
        <div>
          <h3>Recent Purchase Orders</h3>
          <p>Latest procurement transactions</p>
        </div>

        <button
          className="text-btn"
          onClick={() => navigate("/orders")}
        >
          View All
        </button>
      </div>

      <div className="table-wrapper">

        <table className="orders-table">

          <thead>
            <tr>
              <th>Order ID</th>
              <th>Supplier</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (

              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td>{order.supplier}</td>
                <td>{order.date}</td>
                <td>{formatCurrency(order.amount)}</td>

                <td>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentOrders;
