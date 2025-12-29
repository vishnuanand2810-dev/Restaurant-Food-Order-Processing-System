import { useOrders } from "../context/OrderContext";

export default function Kitchen() {
  const { orders, updateStatus, clearOrders } = useOrders();

  return (
    <div className="page-container">
      <h1>Kitchen Orders ({orders.length})</h1>

      {orders.length === 0 && (
        <p className="empty-text">No orders available</p>
      )}

      {orders.map((o) => (
        <div key={o.id} className={`order-item status-${o.status}`}>
          <div>
            <strong>{o.customer}</strong> – {o.item} (x{o.qty})
            <br />
            <span className={`badge badge-${o.status}`}>{o.status}</span>
          </div>

          <button
            className="status-btn"
            disabled={o.status === "Served"}
            onClick={() => updateStatus(o.id)}
          >
            Next
          </button>
        </div>
      ))}

      {orders.length > 0 && (
        <button className="primary-btn" onClick={clearOrders}>
          Clear Orders
        </button>
      )}
    </div>
  );
}
