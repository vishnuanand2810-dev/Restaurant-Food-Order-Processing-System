import { useState } from "react";
import { useOrders } from "../../context/OrderContext";

export default function OrderForm() {
  const { addOrder } = useOrders();

  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!customer || !item || qty <= 0) {
      setError("All fields required & quantity must be > 0");
      setSuccess("");
      return;
    }

    addOrder(customer, item, qty);
    setCustomer("");
    setItem("");
    setQty(1);
    setError("");
    setSuccess("Order placed successfully!");
  };

  return (
    <div className="page-container">
      <h2>Add Order</h2>

      <form className="order-form" onSubmit={submitHandler}>
        <input
          placeholder="Customer Name"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />

        <input
          placeholder="Food Item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <button className="primary-btn" type="submit">
          Place Order
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
}
