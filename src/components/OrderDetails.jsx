import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

const OrderDetails = () => {
 const { id } = useParams();
 const { orders } = useContext(OrderContext);

 const order = orders.find(o => o.id === Number(id));

 if (!order) {
  return <h2>Order not found!</h2>;
 }

 return (
  <div>
   <h1>Order Details</h1>

   <p>{order.product}</p>
   <p>Quantity: {order.quantity}</p>

   <Link to={`/status/${order.id}`}>
    Update Order Status
   </Link>
  </div>
 );
};

export default OrderDetails;
