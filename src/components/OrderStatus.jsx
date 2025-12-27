import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

const OrderStatus = () => {
 const { id } = useParams();
 const navigate = useNavigate();
 const { orders, updateQuantity } = useContext(OrderContext);

 const order = orders.find(o => o.id === Number(id));

 if (!order) {
  return <h2>Order not found!</h2>;
 }

 return (
  <div>
   <h1>Order Status</h1>

   <p>Current Quantity: {order.quantity}</p>

   <button onClick={() => updateQuantity(order.id, 1)}>+</button>
   <button onClick={() => updateQuantity(order.id, -1)}>-</button>

   <br />

   <button onClick={() => navigate(`/orders/${order.id}`)}>
    Back to Order
   </button>
  </div>
 );
};

export default OrderStatus;
